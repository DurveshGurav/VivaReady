'use client';
import { useEffect, useMemo, useState } from 'react';
import { generateViva } from '../lib/viva';

const LANGS = [
  ['java', 'Java'], ['c', 'C'], ['cpp', 'C++'], ['python', 'Python'], ['html', 'HTML/CSS'], ['sql', 'SQL'],
];

const SAMPLE = {
  profile: { name: 'Durvesh Gurav', roll: '42', cls: 'SY Diploma — AIML', subject: 'Java Programming', college: 'Father Agnel Polytechnic, Vashi' },
  practicals: [
    {
      id: 'sample1', no: '1', title: 'Write a Java program to check whether a number is prime',
      aim: 'To write a Java program using loops and conditionals to check if a given number is prime.',
      theory: 'A prime number is divisible only by 1 and itself. We test divisibility from 2 to n/2; if any divisor is found, the number is not prime.',
      language: 'java',
      code: 'import java.util.Scanner;\n\npublic class PrimeCheck {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        System.out.print("Enter a number: ");\n        int n = sc.nextInt();\n        boolean isPrime = true;\n        for (int i = 2; i <= n / 2; i++) {\n            if (n % i == 0) { isPrime = false; break; }\n        }\n        System.out.println(n + (isPrime ? " is prime" : " is not prime"));\n    }\n}',
      output: 'Enter a number: 17\n17 is prime',
      conclusion: 'Thus, we successfully wrote a Java program to check whether a number is prime using a for loop and conditional statements.',
    },
  ],
};

const emptyPractical = () => ({
  id: Math.random().toString(36).slice(2), no: '', title: '', aim: '', theory: '',
  language: 'java', code: '', output: '', conclusion: '',
});

export default function Home() {
  const [profile, setProfile] = useState({ name: '', roll: '', cls: '', subject: '', college: '' });
  const [practicals, setPracticals] = useState([]);
  const [current, setCurrent] = useState(emptyPractical());
  const [tab, setTab] = useState('journal');
  const [revealed, setRevealed] = useState({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('vivaready') || 'null');
      if (saved) { setProfile(saved.profile); setPracticals(saved.practicals); }
    } catch {}
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem('vivaready', JSON.stringify({ profile, practicals }));
  }, [profile, practicals, loaded]);

  const viva = useMemo(
    () => practicals.flatMap((p) => generateViva(p.language, p.code).map((v) => ({ ...v, practical: p.no || '?' }))),
    [practicals]
  );

  const savePractical = () => {
    if (!current.title.trim() && !current.code.trim()) return;
    setPracticals((prev) => {
      const i = prev.findIndex((p) => p.id === current.id);
      const next = i >= 0 ? prev.map((p) => (p.id === current.id ? current : p)) : [...prev, current];
      return next.sort((a, b) => (parseInt(a.no) || 99) - (parseInt(b.no) || 99));
    });
    setCurrent(emptyPractical());
  };

  const loadSample = () => { setProfile(SAMPLE.profile); setPracticals(SAMPLE.practicals); };

  const printMode = (mode) => {
    document.body.dataset.print = mode;
    setTimeout(() => window.print(), 50);
  };

  const field = (label, key, ph) => (
    <label className="field"><span>{label}</span>
      <input value={profile[key]} placeholder={ph} onChange={(e) => setProfile({ ...profile, [key]: e.target.value })} />
    </label>
  );
  const pfield = (label, key, ph, rows) => (
    <label className="field"><span>{label}</span>
      {rows
        ? <textarea rows={rows} value={current[key]} placeholder={ph} onChange={(e) => setCurrent({ ...current, [key]: e.target.value })} />
        : <input value={current[key]} placeholder={ph} onChange={(e) => setCurrent({ ...current, [key]: e.target.value })} />}
    </label>
  );

  return (
    <main>
      <header className="hero no-print">
        <div className="logo">🎓</div>
        <h1>Viva<span>Ready</span></h1>
        <p>Paste your code → get a formatted <b>practical journal PDF</b> + <b>viva questions from your own code</b>. Free, open source, no login. Your data never leaves your browser.</p>
        <div className="heroBtns">
          <button className="btn ghost" onClick={loadSample}>▶ Try with example</button>
          <button className="btn" onClick={() => printMode('journal')}>🖨️ Print / Save Journal PDF</button>
          <button className="btn alt" onClick={() => printMode('viva')}>🎤 Print Viva Sheet</button>
        </div>
      </header>

      <section className="grid no-print">
        <div className="card">
          <h2>1️⃣ Your details</h2>
          {field('Name', 'name', 'Your full name')}
          <div className="row">{field('Roll No.', 'roll', '42')}{field('Class / Div', 'cls', 'SY Diploma — AIML')}</div>
          {field('Subject', 'subject', 'Java Programming')}
          {field('College', 'college', 'Your college name')}
        </div>

        <div className="card">
          <h2>2️⃣ Add a practical</h2>
          <div className="row">
            {pfield('Practical No.', 'no', '1')}
            <label className="field"><span>Language</span>
              <select value={current.language} onChange={(e) => setCurrent({ ...current, language: e.target.value })}>
                {LANGS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </label>
          </div>
          {pfield('Title', 'title', 'Write a program to...')}
          {pfield('Aim', 'aim', 'To write a program...', 2)}
          {pfield('Theory (optional)', 'theory', 'Short theory...', 3)}
          {pfield('Code', 'code', 'Paste your code here', 8)}
          {pfield('Output', 'output', 'Paste program output', 3)}
          {pfield('Conclusion', 'conclusion', 'Thus, we successfully...', 2)}
          <button className="btn full" onClick={savePractical}>➕ Save practical</button>
        </div>

        <div className="card">
          <h2>3️⃣ Your practicals ({practicals.length})</h2>
          {practicals.length === 0 && <p className="muted">No practicals yet. Add one, or tap “Try with example”.</p>}
          {practicals.map((p) => (
            <div key={p.id} className="plist">
              <div><b>#{p.no || '?'}</b> {p.title || '(untitled)'} <span className="tag">{p.language}</span></div>
              <div>
                <button onClick={() => setCurrent(p)}>✏️</button>
                <button onClick={() => setPracticals(practicals.filter((x) => x.id !== p.id))}>🗑️</button>
              </div>
            </div>
          ))}
          <div className="tabs">
            <button className={tab === 'journal' ? 'on' : ''} onClick={() => setTab('journal')}>📓 Journal preview</button>
            <button className={tab === 'viva' ? 'on' : ''} onClick={() => setTab('viva')}>🎤 Viva ({viva.length})</button>
          </div>
        </div>
      </section>

      {tab === 'journal' && (
        <section className="sheet journal-sheet">
          <div className="cover">
            <h2>{profile.college || 'Your College'}</h2>
            <h1>Practical Journal</h1>
            <h3>{profile.subject || 'Subject'}</h3>
            <table className="coverTable"><tbody>
              <tr><td>Name</td><td>{profile.name || '—'}</td></tr>
              <tr><td>Roll No.</td><td>{profile.roll || '—'}</td></tr>
              <tr><td>Class</td><td>{profile.cls || '—'}</td></tr>
            </tbody></table>
          </div>
          <h2 className="indexTitle">Index</h2>
          <table className="indexTable">
            <thead><tr><th>Sr. No.</th><th>Title of Practical</th><th>Date</th><th>Signature</th></tr></thead>
            <tbody>
              {practicals.map((p, i) => (
                <tr key={p.id}><td>{p.no || i + 1}</td><td>{p.title}</td><td></td><td></td></tr>
              ))}
              {practicals.length === 0 && <tr><td colSpan="4">Add practicals to build your index…</td></tr>}
            </tbody>
          </table>
          {practicals.map((p) => (
            <article key={p.id} className="practical">
              <h2>Practical No. {p.no || '?'}</h2>
              <h3>{p.title}</h3>
              {p.aim && <><h4>Aim</h4><p>{p.aim}</p></>}
              {p.theory && <><h4>Theory</h4><p>{p.theory}</p></>}
              {p.code && <><h4>Program</h4><pre className="code">{p.code}</pre></>}
              {p.output && <><h4>Output</h4><pre className="output">{p.output}</pre></>}
              {p.conclusion && <><h4>Conclusion</h4><p>{p.conclusion}</p></>}
            </article>
          ))}
        </section>
      )}

      {tab === 'viva' && (
        <section className="sheet viva-sheet">
          <h2>🎤 Viva Questions — from your own code</h2>
          <p className="muted no-print">Tap a question to reveal the answer. Practice out loud!</p>
          {viva.length === 0 && <p>Add a practical with code and viva questions will appear here automatically.</p>}
          {viva.map((v, i) => (
            <div key={i} className="vivaCard" onClick={() => setRevealed({ ...revealed, [i]: !revealed[i] })}>
              <div className="vivaQ"><span className="tag">Practical {v.practical} · {v.concept}</span><br />Q{i + 1}. {v.q}</div>
              <div className={'vivaA' + (revealed[i] ? ' show' : '')}>{v.a}</div>
            </div>
          ))}
        </section>
      )}

      <footer className="no-print">
        VivaReady — free &amp; open source (MIT). Made for polytechnic &amp; engineering students in India. 🇮🇳
      </footer>
    </main>
  );
}
