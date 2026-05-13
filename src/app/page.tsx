'use client';
import { useEffect, useState } from 'react';

export default function Home() {
  const [html, setHtml] = useState('');

  useEffect(() => {
    // Load the original HTML content (renamed to raw.html to avoid loops)
    fetch('/raw.html')
      .then(res => res.text())
      .then(data => {
        // Extract only the body content to avoid nested <html> tags
        const bodyMatch = data.match(/<body[\s\S]*?>([\s\S]*)<\/body>/i);
        if (bodyMatch) {
            setHtml(bodyMatch[1]);
        } else {
            setHtml(data);
        }
      });
  }, []);

  if (!html) return <div style={{background: '#000', height: '100vh'}} />;

  return (
    <div dangerouslySetInnerHTML={{ __html: html }} />
  );
}
