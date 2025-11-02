import React, { useState, useEffect } from 'react';
import Editor from '@monaco-editor/react';
import { Play, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';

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

      if (language === 'javascript') {
        // Suorita JavaScript-koodi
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
        
        setOutput(output || 'Koodi suoritettu onnistuneesti (ei tulostusta)');
      } else if (language === 'html') {
        // HTML-esikatselu
        setOutput('HTML-esikatselu näkyy alla');
      } else {
        setOutput(`${language.toUpperCase()}-koodin suoritus ei ole vielä tuettu`);
      }
    } catch (error) {
      setHasError(true);
      setOutput(`Virhe: ${error.message}`);
    } finally {
      setIsRunning(false);
    }
  };

  const clearOutput = () => {
    setOutput('');
    setHasError(false);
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
            {language.toUpperCase()} Editor
          </span>
        </div>
        
        {!readOnly && (
          <div className="flex items-center space-x-2">
            <button
              onClick={clearOutput}
              className="flex items-center space-x-1 px-3 py-1 text-sm text-gray-600 hover:text-gray-800 hover:bg-gray-100 rounded transition-colors"
              title="Tyhjennä tuloste"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Tyhjennä</span>
            </button>
            <button
              onClick={runCode}
              disabled={isRunning}
              className="flex items-center space-x-1 px-3 py-1 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-400 text-white rounded text-sm transition-colors"
              title="Suorita koodi"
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
          language={getLanguageForMonaco(language)}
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
          <div className="p-4 bg-gray-900 text-gray-100 font-mono text-sm min-h-[100px] max-h-[200px] overflow-y-auto">
            {output ? (
              <pre className="whitespace-pre-wrap">{output}</pre>
            ) : (
              <span className="text-gray-400">Ei tulostetta...</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CodeEditor;
