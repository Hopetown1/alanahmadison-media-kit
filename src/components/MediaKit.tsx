import type { ReactNode } from 'react';
import { kit, type Variant } from '../kit';

function Envelope() {
  return <svg aria-hidden="true" width="18" height="15" viewBox="0 0 20 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
    <rect x="1.1" y="1.4" width="17.8" height="13.2" rx="1.8" /><path d="m2 3 8 6 8-6" />
  </svg>;
}

function ContactPreview({ footer = false }: { footer?: boolean }) {
  return <details className="contact-preview">
    <summary><Envelope />{footer ? 'Send a brief' : 'Email Alanah'}</summary>
    <p>[Booking email] · Not connected in this review.</p>
  </details>;
}

function MetricList({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return <dl className="metrics">{rows.map(([term, value]) => <div key={term}><dt>{term}</dt><dd>{value}</dd></div>)}</dl>;
}

function Part({ id, title, textured = false, children }: { id: string; title: string; textured?: boolean; children: ReactNode }) {
  return <section id={id} className={`part ${textured ? 'textured' : ''}`} aria-labelledby={`${id}-title`}>
    <div className="part-inner"><h2 className="heading" id={`${id}-title`}><span>{title}</span></h2>{children}</div>
  </section>;
}

function Topics() {
  return <ul className="topics" aria-label="Topics">{kit.topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>;
}

function PlatformStats({ results = false }: { results?: boolean }) {
  return <div className="platforms">{kit.platforms.map(({ name, demographics, results: resultName }) => (
    <section className="platform" key={name}>
      <header><h3>{results ? resultName : name}</h3><p>{results ? '[Count] posts · [Post dates]' : `${demographics} · [Dates]`}</p></header>
      <MetricList rows={results ? kit.results : kit.audience} />
      {results && <p>Measurement window: [Dates]{name === 'Instagram' && <span className="calculation">Custom interaction rate</span>}</p>}
    </section>
  ))}</div>;
}

function ClipSlots() {
  return <>
    <p className="center-note">By views · Posts from [dates] · Views to [date]</p>
    <ol className="triptych">{kit.clips.map((number) => <li key={number}>
      <details className="clip">
        <summary aria-label={`TikTok slot ${number} reporting details`}>
          <span className="poster"><i>{number}</i><span>TikTok cover<br />[Empty]</span></span>
          <strong>[Clip title]</strong><span>[Views]</span><span>[Post date]</span><span className="clip-toggle">Details</span>
        </summary>
        <div className="clip-detail">
          <MetricList rows={[
            ['Purpose', '[What the video shows]'], ['Views as of', '[Date]'],
            ['Sponsorship', '[Status]'], ['Paid distribution', '[Status]'],
          ]} />
          <p>No verified TikTok link or cover yet.</p>
        </div>
      </details>
    </li>)}</ol>
    <p className="method">Highlights, not typical results. Open a slot for its reporting details.</p>
  </>;
}

export default function MediaKit({ variant }: { variant: Variant }) {
  const signature = variant.id === 'signature';
  const name = <h1 className="creator-name">{kit.first} <em>{kit.last}</em></h1>;
  const credit = <p className="label credit">Personal finance creator</p>;

  return <article className={`kit ${variant.id}`}>
    <header id="intro" className="hero">
      <div className="hero-frame">
        <div className="mast"><p className="label">Media kit</p><p>TikTok · Instagram <span>[Links pending]</span></p></div>
        <div className="intro">
          {signature ? <>{name}{credit}</> : <>{credit}{name}</>}
          <p className="pitch">{kit.pitch}</p>
          <ContactPreview />
          <span className="pdf-note">Agency PDF [Pending]</span>
        </div>
      </div>
    </header>
    {!signature && <Topics />}
    <Part id="audience" title="Audience"><PlatformStats /></Part>
    {signature && <section className="textured statement" aria-labelledby="topics-title">
      <h2 id="topics-title" className="label">What I cover</h2>
      <p>Payday routines, <em>investing basics</em> and the way we think about money.</p>
    </section>}
    <Part id="results" title="Typical results" textured={variant.id === 'classic'}>
      <PlatformStats results />
      <p className="method">{kit.method} Rate = 100 × total interactions ÷ total views on the same posts.</p>
    </Part>
    <Part id="clips" title="Top-performing TikToks" textured={variant.id === 'studio'}><ClipSlots /></Part>
    <Part id="contact" title="Partnership enquiries">
      <p className="pitch">{kit.brief}</p>
      <p>[Available formats] · [Booking email]</p>
      <ContactPreview footer />
    </Part>
  </article>;
}
