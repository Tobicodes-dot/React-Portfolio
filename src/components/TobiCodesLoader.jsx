import { useEffect, useRef } from 'react';
import './tobicodes-loader.css';
import { mountTobiCodesLoader } from './tobicodes-loader';

/** Wrap your app:  <TobiCodesLoader><App /></TobiCodesLoader>  (add 'use client' on top in Next.js) */
export default function TobiCodesLoader({ children, onReady }) {
  const siteRef = useRef(null);
  useEffect(() => mountTobiCodesLoader({ site: siteRef.current, onReady }), []); // eslint-disable-line react-hooks/exhaustive-deps
  return <div className="tc-site" ref={siteRef}>{children}</div>;
}
