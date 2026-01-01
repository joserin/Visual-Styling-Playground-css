
import React, { useEffect, useRef } from 'react';
import { useHtml, useCss, useSetSelectedLocation } from '../store';
import { injectSourceLocation } from '../utils/helpers';

const CanvasPanel: React.FC = () => {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const html = useHtml();
  const css = useCss();
  const setSelectedLocation = useSetSelectedLocation();

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.data?.type === 'ELEMENT_SELECTED') {
        const { location, styles, className, id, currentValues } = event.data;
        const [line, col, tag] = location.split(':');
        
        setSelectedLocation({
          line: parseInt(line),
          column: parseInt(col),
          tag: tag,
          className: className,
          id: id
        },currentValues);

        // Sync visual properties to Zustand
        //resetStyles(styles);
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [setSelectedLocation]);

  const processedHtml = injectSourceLocation(html);

  const srcDoc = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>
          ${css}
          [data-source-loc]:hover {
            outline: 2px solid #3b82f6 !important;
            cursor: pointer;
          }
          [data-source-loc].selected {
            outline: 2px solid #ef4444 !important;
          }
        </style>
      </head>
      <body>
        ${processedHtml}
        <script>
          document.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            
            const target = e.target.closest('[data-source-loc]');
            if (!target) return;

            // Remove previous selections
            document.querySelectorAll('.selected').forEach(el => el.classList.remove('selected'));
            target.classList.add('selected');

            const location = target.getAttribute('data-source-loc');
            const className = target.getAttribute('class')?.replace('selected', '').trim() || '';
            const cleanClassName = className.replace('selected', '').trim();
            const id = target.getAttribute('id') || '';          // Capturamos el ID
            const computed = window.getComputedStyle(target);
            

            window.parent.postMessage({
              type: 'ELEMENT_SELECTED',
              location,
              className: cleanClassName,
              id,
            }, '*');
          }, true);
        </script>
      </body>
    </html>
  `;

  return (
    <div className="flex flex-col h-full w-full bg-slate-900 border border-slate-700 overflow-hidden relative">
      <div className="flex items-center px-4 py-2 bg-slate-800 border-b border-slate-700">
        <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Canvas</span>
      </div>
      <div className="flex-1 bg-white">
        <iframe
          ref={iframeRef}
          title="Live Preview"
          srcDoc={srcDoc}
          sandbox="allow-scripts"
          className="w-full h-full border-none"
        />
      </div>
    </div>
  );
};

export default CanvasPanel;
