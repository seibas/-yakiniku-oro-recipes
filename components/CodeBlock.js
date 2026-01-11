import 'prismjs/themes/prism-tomorrow.css';
import Prism from 'prismjs';
import { useEffect } from 'react';

export default function CodeBlock({ code, language = 'javascript' }) {
  useEffect(() => {
    Prism.highlightAll();
  }, [code, language]);

  return (
    <pre className={`language-${language}`}
         style={{ borderRadius: 12, background: '#23272e', padding: 18, overflowX: 'auto', fontSize: 15 }}>
      <code className={`language-${language}`}>{code}</code>
    </pre>
  );
}
