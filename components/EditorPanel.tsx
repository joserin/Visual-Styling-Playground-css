
import React, { useEffect, useRef } from 'react';
import Editor, { OnMount } from '@monaco-editor/react';

interface EditorPanelProps {
  title: string;
  language: 'html' | 'css';
  value: string;
  onChange?: (value: string | undefined) => void;
  readOnly?: boolean;
  highlightLine?: number | null;
}

const EditorPanel: React.FC<EditorPanelProps> = ({ 
  title, 
  language, 
  value, 
  onChange, 
  readOnly = false,
  highlightLine
}) => {
  const editorRef = useRef<any>(null);

  const handleEditorDidMount: OnMount = (editor) => {
    editorRef.current = editor;
  };

  useEffect(() => {
    if (editorRef.current && highlightLine) {
      editorRef.current.revealLineInCenter(highlightLine);
      editorRef.current.setSelection({
        startLineNumber: highlightLine,
        startColumn: 1,
        endLineNumber: highlightLine,
        endColumn: 100
      });
    }
  }, [highlightLine]);

  return (
    <div className="flex flex-col h-full w-full bg-[#1e1e1e] border border-slate-700 overflow-hidden">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">{title}</span>
        {readOnly && <span className="text-[10px] bg-slate-700 px-1.5 py-0.5 rounded text-slate-500 uppercase">Read Only</span>}
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          language={language}
          theme="vs-dark"
          value={value}
          onChange={onChange}
          onMount={handleEditorDidMount}
          options={{
            readOnly,
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            padding: { top: 10 },
            cursorSmoothCaretAnimation: "off",
            formatOnPaste: false,
            formatOnType: false,
            stablePeek: true,
          }}
        />
      </div>
    </div>
  );
};

export default EditorPanel;
