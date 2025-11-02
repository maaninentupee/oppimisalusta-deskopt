import React from 'react';
import JavaScriptEditor from './JavaScriptEditor';
import HTMLEditor from './HTMLEditor';
import CSSEditor from './CSSEditor';
import PythonEditor from './PythonEditor';
import CSharpEditor from './CSharpEditor';

const EditorFactory = ({ language, initialCode = '', height = '400px', readOnly = false, showOutput = true, onCodeChange }) => {
  switch (language) {
    case 'javascript':
      return <JavaScriptEditor initialCode={initialCode} height={height} readOnly={readOnly} showOutput={showOutput} onCodeChange={onCodeChange} />;
    case 'html':
      return <HTMLEditor initialCode={initialCode} height={height} readOnly={readOnly} showOutput={showOutput} onCodeChange={onCodeChange} />;
    case 'css':
      return <CSSEditor initialCode={initialCode} height={height} readOnly={readOnly} showOutput={showOutput} onCodeChange={onCodeChange} />;
    case 'python':
      return <PythonEditor initialCode={initialCode} height={height} readOnly={readOnly} showOutput={showOutput} onCodeChange={onCodeChange} />;
    case 'csharp':
      return <CSharpEditor initialCode={initialCode} height={height} readOnly={readOnly} showOutput={showOutput} onCodeChange={onCodeChange} />;
    default:
      return <JavaScriptEditor initialCode={initialCode} height={height} readOnly={readOnly} showOutput={showOutput} onCodeChange={onCodeChange} />;
  }
};

export default EditorFactory;
