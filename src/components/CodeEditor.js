import React, { useState, useEffect, useRef } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, CheckCircle, AlertCircle, Download } from 'lucide-react';
import { executeCode } from '../services/codeExecutor';

const CodeEditor = ({ 
  initialCode = '', 
  language = 'javascript', 
  onCodeChange,
  onRun,
  showOutput = true,
  height = '300px',
  readOnly = false 
}) => {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState('');
  const [isRunning, setIsRunning] = useState(false);
  const [hasError, setHasError] = useState(false);
  const previewRef = useRef(null);
  const normalizedLang = (language || 'javascript').toString().trim().toLowerCase();
  const canRun = normalizedLang === 'javascript' || normalizedLang === 'html' || normalizedLang === 'css' || normalizedLang === 'python' || normalizedLang === 'csharp';
  const pyodideRef = useRef(null);

  const ensurePyodide = async () => {
    if (pyodideRef.current) return pyodideRef.current;
    if (!window.loadPyodide) {
      await new Promise((resolve, reject) => {
        const s = document.createElement('script');
        s.src = 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/pyodide.js';
        s.async = true;
        s.crossOrigin = 'anonymous';
        s.onload = resolve;
        s.onerror = () => reject(new Error('Pyodide-skriptin lataus epäonnistui'));
        document.body.appendChild(s);
      });
    }
    if (!window.loadPyodide) {
      throw new Error('Pyodidea ei voitu ladata. Tarkista verkkoyhteys.');
    }
    const py = await window.loadPyodide({ indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.24.1/full/' });
    pyodideRef.current = py;
    return py;
  };


  useEffect(() => {
    setCode(initialCode);
  }, [initialCode]);

  const handleCodeChange = (value) => {
    setCode(value || '');
    if (onCodeChange) {
      onCodeChange(value || '');
    }
  };

  const runCode = async () => {
    if (!code.trim()) {
      setOutput('Kirjoita koodia ensin!');
      return;
    }

    setIsRunning(true);
    setOutput('Suoritetaan koodia...');
    setHasError(false);

    try {
      const logs = [];
      const originalLog = console.log;
      const originalError = console.error;
      const originalWarn = console.warn;
      
      // Kaappaa console tulosteet
      console.log = (...args) => {
        logs.push('LOG: ' + args.map(arg => 
          typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
        ).join(' '));
      };
      
      console.error = (...args) => {
        logs.push('ERROR: ' + args.join(' '));
      };
      
      console.warn = (...args) => {
        logs.push('WARN: ' + args.join(' '));
      };

      if (normalizedLang === 'javascript') {
        try {
          new Function(code);
          const func = new Function(code);
          const result = func();
          
          // Palauta alkuperäiset console-funktiot
          console.log = originalLog;
          console.error = originalError;
          console.warn = originalWarn;
          
          let output = logs.length > 0 ? logs.join('\n') : '';
          if (result !== undefined) {
            output += (output ? '\n' : '') + `Palautusarvo: ${result}`;
          }
          
          // Jos ei tulostusta eikä palautusarvoa, anna selkeämpi viesti
          if (!output) {
            output = '✅ Koodi suoritettiin onnistuneesti!\n💡 Vinkki: Lisää console.log() nähdäksesi tulokset';
          }
          
          setOutput(output);
          setHasError(false);
        } catch (syntaxError) {
          // Palauta alkuperäiset console-funktiot
          console.log = originalLog;
          console.error = originalError;
          console.warn = originalWarn;
          
          setHasError(true);
          
          // Analysoi virhetyyppi ja anna spesifimpi ohje
          let errorMessage = syntaxError.message;
          let specificHelp = '';
          
          if (errorMessage.includes('Unexpected token')) {
            specificHelp = '\n🔍 Odottamaton merkki - tarkista sulkumerkit ja pilkut';
          } else if (errorMessage.includes('is not defined')) {
            specificHelp = '\n🔍 Muuttuja ei ole määritelty - lisää let, const tai var';
          } else if (errorMessage.includes('Unexpected end of input')) {
            specificHelp = '\n🔍 Koodi päättyy kesken - tarkista sulkumerkit';
          } else if (code.includes('consol.log')) {
            specificHelp = '\n🔍 Kirjoitusvirhe: "consol.log" → "console.log"';
          }
          
          setOutput(`❌ VIRHE KOODISSA!\n\n${errorMessage}${specificHelp}\n\n💡 Yleisiä korjauksia:\n• Tarkista kirjoitusasu (console.log)\n• Lisää puuttuvat sulkumerkit\n• Määrittele muuttujat: let x = 5;\n• Lisää puolipisteet rivien loppuun`);
        }
      } else if (normalizedLang === 'html') {
        if (previewRef.current) {
          previewRef.current.srcdoc = code;
        }
        setHasError(false);
        setOutput('');
      } else if (normalizedLang === 'python' && false) { // Väliaikaisesti pois käytöstä - käytä Judge0:ta
        setOutput('Ladataan Python-ympäristöä... (ensimmäinen kerta voi kestää)');
        const py = await ensurePyodide();
        py.globals.set('USER_CODE', code);
        await py.runPythonAsync(`
import sys, io, traceback
buf = io.StringIO()
_stdout, _stderr = sys.stdout, sys.stderr
sys.stdout = buf
sys.stderr = buf
_err = ''
try:
    exec(USER_CODE, {})
except Exception:
    _err = traceback.format_exc()
finally:
    sys.stdout, sys.stderr = _stdout, _stderr
_out = buf.getvalue()
`);
        const out = py.runPython('_out');
        const err = py.runPython('_err');
        if (err) {
          setHasError(true);
          setOutput(String(err));
        } else {
          setHasError(false);
          setOutput(String(out) || '✅ Koodi suoritettiin onnistuneesti!');
        }
      } else if (normalizedLang === 'css') {
        const html = `<!DOCTYPE html><html><head><meta charset="UTF-8"><style>${code}</style></head><body><h2>Esikatselu</h2><div class="p-4">Tässä näkyy tyylien vaikutus.</div></body></html>`;
        if (previewRef.current) {
          previewRef.current.srcdoc = html;
        }
        setHasError(false);
        setOutput('');
      } else if (normalizedLang === 'csharp' || normalizedLang === 'python') {
        // Suorita koodi Judge0 API:lla (C# ja Python)
        const langName = normalizedLang === 'python' ? 'Python' : 'C#';
        setOutput(`⏳ Suoritetaan ${langName}-koodia pilvessä...`);
        const result = await executeCode(code, normalizedLang);
        
        if (result.success) {
          setHasError(false);
          setOutput(result.output || '✅ Koodi suoritettiin onnistuneesti!');
          if (result.time) {
            setOutput(prev => prev + `\n\n⏱️ Suoritusaika: ${result.time}s`);
          }
        } else {
          setHasError(true);
          setOutput(result.error || '❌ Virhe koodin suorituksessa');
        }
      } else {
        setOutput(`${normalizedLang.toUpperCase()}-koodin suoritus ei ole vielä tuettu`);
      }
    } catch (error) {
      setHasError(true);
      setOutput(`Virhe: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const clearEditor = () => {
    setCode('');
    if (onCodeChange) {
      onCodeChange('');
    }
    setOutput('');
    setHasError(false);
    if (previewRef.current) {
      previewRef.current.srcdoc = '';
    }
  };

  const downloadCode = () => {
    if (!code.trim()) {
      setOutput('Ei koodia ladattavaksi!');
      return;
    }

    // Määritä tiedostopääte kielen mukaan
    const extensions = {
      'javascript': 'js',
      'html': 'html',
      'css': 'css',
      'python': 'py',
      'csharp': 'cs'
    };
    const mimes = {
      'javascript': 'text/javascript',
      'html': 'text/html',
      'css': 'text/css',
      'python': 'text/plain',
      'csharp': 'text/plain'
    };
    
    const extension = extensions[normalizedLang] || 'txt';
    const filename = `koodi.${extension}`;
    
    // Luo ja lataa tiedosto
    const blob = new Blob([code], { 
      type: mimes[normalizedLang] || 'text/plain'
    });
    
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    
    setOutput(`✅ Koodi ladattu tiedostoon: ${filename}`);
  };

  const getLanguageForMonaco = (lang) => {
    const languageMap = {
      'javascript': 'javascript',
      'html': 'html',
      'css': 'css',
      'python': 'python',
      'csharp': 'csharp'
    };
    return languageMap[lang] || 'javascript';
  };

  return (
    <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
      {/* Header */}
      <div className="bg-gray-50 px-4 py-2 border-b border-gray-200 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <div className="flex items-center space-x-1">
            <div className="w-3 h-3 bg-red-400 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
            <div className="w-3 h-3 bg-green-400 rounded-full"></div>
          </div>
          <span className="text-sm font-medium text-gray-700 ml-2">
            {normalizedLang === 'csharp' ? 'C#' : normalizedLang.toUpperCase()} Editor
          </span>
        </div>
        
        {!readOnly && (
          <div className="flex items-center space-x-2">
            <button
              onClick={downloadCode}
              className="flex items-center space-x-1 px-3 py-1 text-sm text-blue-600 hover:text-blue-800 hover:bg-blue-50 rounded transition-colors"
              title="Lataa koodi tiedostoksi"
            >
              <Download className="h-4 w-4" />
              <span>Lataa koodi</span>
            </button>
            <button
              onClick={clearEditor}
              className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded transition-colors"
              title="Tyhjennä editori"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Tyhjennä</span>
            </button>
            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center space-x-1 px-3 py-1 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded text-sm transition-colors"
              title={'Suorita koodi'}
            >
              <Play className="h-4 w-4" />
              <span>{isRunning ? 'Suoritetaan...' : 'Suorita koodi'}</span>
            </button>
          </div>
        )}
      </div>

      {/* Monaco Editor */}
      <div style={{ height }}>
        <Editor
          height="100%"
          language={getLanguageForMonaco(normalizedLang)}
          value={code}
          onChange={handleCodeChange}
          options={{
            selectOnLineNumbers: true,
            automaticLayout: true,
            fontSize: 14,
            theme: 'vs-light',
            minimap: { enabled: false },
            scrollBeyondLastLine: false,
            wordWrap: 'on',
            readOnly: readOnly,
            tabSize: 2
          }}
        />
      </div>

      {/* Output Section */}
      {showOutput && (
        <div className="border-t border-gray-200">
          <div className="bg-gray-50 px-4 py-2 border-b border-gray-200">
            <div className="flex items-center space-x-2">
              {hasError ? (
                <AlertCircle className="h-4 w-4 text-red-500" />
              ) : (
                <CheckCircle className="h-4 w-4 text-green-500" />
              )}
              <span className="text-sm font-medium text-gray-700">Tuloste</span>
            </div>
          </div>
          {normalizedLang === 'html' || normalizedLang === 'css' ? (
            <div className="p-0 bg-white">
              <iframe ref={previewRef} title="preview" className="w-full h-64 border-0 bg-white"></iframe>
            </div>
          ) : (
            <div className="p-4 bg-gray-900 text-gray-100 font-mono text-sm min-h-[100px] max-h-[200px] overflow-y-auto">
              {output ? (
                <pre className="whitespace-pre-wrap">{output}</pre>
              ) : (
                <span className="text-gray-400">Ei tulostetta...</span>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
