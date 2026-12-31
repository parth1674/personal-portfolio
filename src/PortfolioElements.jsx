import React, { useEffect, useId, useRef } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Check,
  Code2,
  Database,
  Github,
  GraduationCap,
  Layers3,
  Linkedin,
  Mail,
  Menu,
  Sparkles,
  X,
} from 'lucide-react';

export { LINKEDIN, GITHUB, EMAIL, projects, filters, skillGroups, credentials } from './portfolioData.js';

export function BrandMark() {
  return <span className="brand-mark" aria-hidden="true">PV<span>.</span></span>;
}

export function OrbitVisual() {
  return (
    <div className="orbit-scene" aria-label="An orbit diagram representing connected software systems" role="img">
      <div className="orbit-halo" />
      <div className="orbit orbit-one"><i /></div>
      <div className="orbit orbit-two"><i /></div>
      <div className="orbit orbit-three"><i /></div>
      <div className="orbit-core">
        <span>PV</span>
        <small>BUILD / LEARN / SHIP</small>
      </div>
      <div className="orbit-label orbit-label-top"><span className="tiny-dot lime" /> APPLICATIONS</div>
      <div className="orbit-label orbit-label-right">DATA <span>↗</span></div>
      <div className="orbit-label orbit-label-bottom">SYSTEMS <span className="tiny-dot coral" /></div>
      <div className="orbit-satellite sat-one"><Code2 size={17} /></div>
      <div className="orbit-satellite sat-two"><Database size={17} /></div>
      <div className="orbit-satellite sat-three"><Sparkles size={16} /></div>
      <span className="orbit-index">FIG. 01 — MY PRACTICE</span>
    </div>
  );
}

function ProjectArtwork({ project }) {
  const gradientId = `health-${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  if (project.art === 'studio') {
    return (
      <div className="art-window art-studio" style={{ '--art-accent': project.accent }} aria-hidden="true">
        <div className="studio-top"><span className="studio-mark">✳</span><b>{project.visual}</b><span className="studio-dots">•••</span></div>
        <div className="studio-body">
          <div className="studio-label">WORKSPACE / {project.number}</div>
          <strong>{project.signal}</strong>
          <div className="studio-chart">{[30, 47, 39, 64, 52, 72, 60, 86, 73, 95, 81, 100].map((height, index) => <i key={index} style={{ height: `${height}%`, '--bar-index': index }} />)}</div>
          <div className="studio-baseline"><span>01</span><span>06</span><span>12</span></div>
        </div>
      </div>
    );
  }
  if (project.art === 'signalops') {
    return (
      <div className="art-window art-signalops">
        <div className="art-window-bar"><span className="window-lights"><i /><i /><i /></span><span>signalops / incident-room</span><span className="art-live"><b /> LIVE</span></div>
        <div className="signal-art-body">
          <div className="signal-side"><span className="signal-brand">s<span>.</span></span><i /><i /><i /><i /><div className="side-avatar">P</div></div>
          <div className="signal-main">
            <div className="signal-heading"><div><span className="art-kicker">INCIDENT COMMAND</span><strong>High latency detected</strong></div><span className="severity">SEV 2</span></div>
            <div className="signal-status"><span><i /> API gateway</span><strong>Degraded</strong><span>p95 latency <b>842ms</b></span></div>
            <div className="wave-wrap"><div className="wave-label"><span>REQUEST LATENCY</span><b>+ 218%</b></div><svg viewBox="0 0 440 76" preserveAspectRatio="none" aria-hidden="true"><path d="M0 54 C22 52 27 50 43 52 S67 57 84 47 S104 54 121 46 S148 49 160 41 S177 45 188 27 S207 49 218 37 S238 45 251 30 S271 39 284 23 S300 35 319 9 S334 31 348 20 S362 36 376 17 S391 35 407 21 S423 29 433 14 S440 18" fill="none" stroke="#baff67" strokeWidth="2" /></svg></div>
            <div className="copilot-line"><span className="copilot-spark">✳</span><span>Copilot found a recent deploy <b>14 min ago</b></span><ArrowUpRight size={13} /></div>
          </div>
        </div>
      </div>
    );
  }

  if (project.art === 'churn') {
    return (
      <div className="art-window art-churn">
        <div className="churn-top"><div className="churn-brand"><span className="churn-symbol">c</span><b>churn<span>iq</span></b></div><span className="churn-date">TELCO PORTFOLIO <i>·</i> LIVE VIEW</span></div>
        <div className="churn-title"><span>RETENTION INTELLIGENCE</span><b>Customer overview</b></div>
        <div className="churn-metrics"><div><small>CHURN RISK</small><b>26.5<span>%</span></b><em>↑ 2.4% this month</em></div><div><small>CUSTOMERS</small><b>7,043</b><em>Benchmark dataset</em></div><div><small>MODEL</small><b className="model-pill">READY <i /></b><em>Logistic regression</em></div></div>
        <div className="churn-chart"><div className="chart-copy"><small>RISK BY TENURE</small><span>Customers with shorter contracts are more likely to leave.</span></div><div className="bar-chart" aria-hidden="true"><i style={{ height: '34%' }} /><i style={{ height: '49%' }} /><i style={{ height: '41%' }} /><i style={{ height: '73%' }} /><i style={{ height: '58%' }} /><i style={{ height: '91%' }} /><i style={{ height: '67%' }} /><i style={{ height: '100%' }} /><i style={{ height: '76%' }} /></div></div>
      </div>
    );
  }

  if (project.art === 'health') {
    return (
      <div className="art-window art-health">
        <div className="health-top"><div><span className="health-cross">✳</span><b>care<span>scope</span></b></div><span className="health-date">REPORT / 01</span></div>
        <div className="health-summary"><div><small>HEALTHCARE SNAPSHOT</small><b>Patient analytics</b></div><span className="health-filter">All records <span>⌄</span></span></div>
        <div className="health-cards"><div><small>TOTAL PATIENTS</small><b>300<span>+</span></b><em>Records reviewed</em></div><div><small>CONDITION MIX</small><b>04</b><em>Key categories</em></div></div>
        <div className="health-chart"><div className="health-legend"><span>Patient distribution</span><i><b /> Trend</i></div><svg viewBox="0 0 420 105" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id={gradientId} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#7fe5d1" stopOpacity=".32" /><stop offset="1" stopColor="#7fe5d1" stopOpacity="0" /></linearGradient></defs><path d="M0 79 C35 72 44 82 72 63 S112 72 140 49 S178 62 210 45 S245 54 276 30 S311 48 345 22 S384 42 420 11 V105 H0Z" fill={`url(#${gradientId})`}/><path d="M0 79 C35 72 44 82 72 63 S112 72 140 49 S178 62 210 45 S245 54 276 30 S311 48 345 22 S384 42 420 11" fill="none" stroke="#7fe5d1" strokeWidth="2" /></svg><div className="health-axis"><span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span><span>NOV</span></div></div>
      </div>
    );
  }

  return (
    <div className="art-window art-loan">
      <div className="loan-top"><div className="loan-brand"><span>l.</span> ledgerly</div><span className="loan-date">WORKSPACE / ADMIN</span></div>
      <div className="loan-heading"><div><small>OVERVIEW</small><b>Good morning, Parth</b></div><span className="loan-avatar">PV</span></div>
      <div className="loan-balance"><div><span>ACTIVE PRINCIPAL</span><b>₹ 8,42,500</b><small>Across 24 active loans</small></div><div className="loan-balance-mark">↗ <span>+12.8%</span></div></div>
      <div className="loan-bottom"><div className="loan-chart-mini"><small>REPAYMENT ACTIVITY</small><div className="loan-bars">{[34, 51, 40, 69, 52, 86, 61, 74, 95, 69, 80, 62].map((height, i) => <i key={i} style={{ height: `${height}%` }} />)}</div></div><div className="loan-next"><small>UPCOMING DUE</small><b>₹ 18,200</b><span><i /> NEXT CYCLE</span></div></div>
    </div>
  );
}

export function ProjectCard({ project, onOpen, index }) {
  return (
    <article className={`project-card project-${project.art}`} style={{ '--card-index': index }}>
      <button className="project-card-button" onClick={() => onOpen(project)} aria-label={`View details for ${project.name}`}>
        <div className="project-art"><ProjectArtwork project={project} /><span className="project-art-arrow"><ArrowUpRight size={20} /></span></div>
        <div className="project-card-copy">
          <div className="project-meta"><span>{project.category}{project.recent && ' · RECENT'}</span><span>/{project.number}</span></div>
          <div className="project-title-line"><h3>{project.name}</h3><ArrowUpRight size={18} /></div>
          <p>{project.strap}</p>
          <div className="project-card-foot"><span>{project.metricValue || project.visual} <small>{project.metric || 'PROJECT FOCUS'}</small></span><span className="card-foot-note">{project.note || 'Explore project details'}</span></div>
        </div>
      </button>
      <div className="project-links">
        {project.links.map((link) => <a key={link.href} className={link.live ? 'live-link' : ''} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={14} /></a>)}
      </div>
    </article>
  );
}

export function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    if (!dialog.open) dialog.showModal();
    const handleClose = () => onClose();
    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog className="project-dialog" ref={dialogRef} onClick={(event) => { if (event.target === event.currentTarget) dialogRef.current?.close(); }} onCancel={(event) => { event.preventDefault(); dialogRef.current?.close(); }}>
      <div className="dialog-top"><span className="eyebrow">PROJECT / {project.number}</span><button className="icon-button dialog-close" onClick={() => dialogRef.current?.close()} aria-label="Close project details"><X size={19} /></button></div>
      <div className="dialog-art"><ProjectArtwork project={project} /></div>
      <div className="dialog-copy"><span className="eyebrow">{project.category}</span><h2>{project.name}</h2><p>{project.description}</p><div className="dialog-tags">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="dialog-links">{project.links.map((link) => <a key={link.href} className={link.live ? 'button button-primary' : 'button button-secondary'} href={link.href} target="_blank" rel="noreferrer">{link.label} <ArrowUpRight size={17} /></a>)}</div></div>
    </dialog>
  );
}

