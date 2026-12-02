import { lazy, Suspense, useState } from 'react';
import { useLang } from '../i18n.jsx';
import { ui } from '../data.js';
import { companyProjects, companyUi } from '../company.js';
import Diagram from './Diagram.jsx';

const ProjectDialog = lazy(() => import('./ProjectDialog.jsx'));

function CommitChart({ onOpen }) {
  const { t } = useLang();
  const max = Math.max(...companyProjects.map((p) => p.commits));
  return (
    <div className="commits">
      <h3>{t(companyUi.chartTitle)}</h3>
      <ol>
        {[...companyProjects].sort((a, b) => b.commits - a.commits).map((p) => (
          <li key={p.id}>
            <button type="button" onClick={() => onOpen(p.id)}>
              <span className="nm">{t(p.title)}</span>
              <span className="track"><span className="fill" style={{ '--w': `${(p.commits / max) * 100}%` }} /></span>
              <span className="nb">{p.commits}+</span>
            </button>
          </li>
        ))}
      </ol>
      <p className="note">{t(companyUi.chartNote)}</p>
    </div>
  );
}

function Card({ p, onOpen }) {
  const { t } = useLang();
  return (
    <button className={`card co ${p.size === 'full' ? 'full' : ''}`} type="button" onClick={() => onOpen(p.id)}>
      <Diagram lanes={p.diagram} compact />
      <div>
        <span className="tag live">{t(p.tag)}</span>
        <h3 style={{ marginTop: 12 }}>{t(p.title)}</h3>
        <p>{t(p.short)}</p>
        <span className="more">{t(ui.readCase)}</span>
      </div>
    </button>
  );
}

export default function Company() {
  const { t } = useLang();
  const [openId, setOpenId] = useState(null);
  const project = companyProjects.find((p) => p.id === openId);

  return (
    <section className="wrap sec" id="homepower" aria-labelledby="h-homepower">
      <div className="head">
        <h2 id="h-homepower">{t(companyUi.title)}</h2>
        <p>{t(companyUi.sub)}</p>
      </div>
      <CommitChart onOpen={setOpenId} />
      <div className="bento cobento">
        {companyProjects.map((p) => <Card key={p.id} p={p} onOpen={setOpenId} />)}
      </div>
      {project && (
        <Suspense fallback={null}>
          <ProjectDialog project={{ ...project, company: true }} onClose={() => setOpenId(null)} />
        </Suspense>
      )}
    </section>
  );
}
