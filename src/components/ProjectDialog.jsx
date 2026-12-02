import { useEffect, useRef } from 'react';
import { useLang } from '../i18n.jsx';
import { ui } from '../data.js';
import { companyUi } from '../company.js';
import Diagram from './Diagram.jsx';

// Usa el <dialog> nativo: foco atrapado, Escape y fondo bloqueado sin librerías.
export default function ProjectDialog({ project, onClose }) {
  const { t } = useLang();
  const ref = useRef(null);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    const handle = () => onClose();
    d.addEventListener('close', handle);
    return () => d.removeEventListener('close', handle);
  }, [onClose]);

  const titleId = `dh-${project.id}`;
  const ex = project.example;
  return (
    <dialog ref={ref} aria-labelledby={titleId} onClick={(e) => { if (e.target === ref.current) ref.current.close(); }}>
      <div className="dlg">
        <div className="dlg-top">
          <div>
            <span className={`tag ${project.live || project.company ? 'live' : ''}`}>{t(project.dialogTag ?? project.tag)}</span>
            <h3 id={titleId}>{t(project.dialogTitle ?? project.title)}</h3>
          </div>
          <button className="close" type="button" aria-label={t(ui.close)} onClick={() => ref.current.close()}>✕</button>
        </div>
        <p className="intro">{t(project.intro)}</p>

        {project.diagram && (
          <div className="blk">
            <h4>{t(companyUi.how)}</h4>
            <Diagram lanes={project.diagram} label={t(project.title)} />
          </div>
        )}

        <div className="blk">
          {project.company && <h4>{t(companyUi.did)}</h4>}
          <ul>{project.points.map((pt, i) => <li key={i}>{t(pt)}</li>)}</ul>
        </div>

        {ex && (
          <div className="blk">
            <h4>{t(companyUi.example)}: {t(ex.title)}</h4>
            <ol className="steps">{ex.steps.map((s, i) => <li key={i}>{t(s)}</li>)}</ol>
            {ex.code && <pre className="code ex">{ex.code}</pre>}
            <p className="note">{t(companyUi.exampleNote)}</p>
          </div>
        )}

        <div className="meta">{project.stack.map((s, i) => <span key={i} className="chip">{t(s)}</span>)}</div>
        {project.url && (
          <div className="blk">
            <a className="btn" href={project.url} target="_blank" rel="noopener" style={{ justifySelf: 'start' }}>{t(companyUi.live)}</a>
            <p className="note">{t(companyUi.liveNote)}</p>
          </div>
        )}
        {project.repo && (
          <a className="btn primary" href={project.repo} target="_blank" rel="noopener" style={{ justifySelf: 'start' }}>{t(ui.seeCode)}</a>
        )}
        {project.company && <p className="note">{t(companyUi.privateNote)}</p>}
        {project.private && <p className="note">{t(ui.privateRepo)}</p>}
        {project.note && <p className="note">{t(project.note)}</p>}
      </div>
    </dialog>
  );
}
