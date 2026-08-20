'use client';

import { useState } from 'react';

const publications = [
  {
    year: '2026',
    title: 'Energy dependent production and radionuclidic purity of Sc-47 from Ca-48 reactions: a combined theoretical and data from EXFOR library using the EMPIRE code.',
    journal: 'EJNMMI Radiopharmacy and Chemistry',
    doi: '10.1186/s41181-026-00463-x',
    tag: 'Nuclear Physics'
  },
  {
    year: '2026',
    title: 'Assessment of indoor radon exposure risks in residential buildings using corentium home radon gas detector in Masha, South Wollo, Ethiopia',
    journal: 'Scientific Reports',
    doi: '10.1038/s41598-026-61576-6',
    tag: 'Radon & Health'
  },
  {
    year: '2026',
    title: 'Radon gas mapping for environmental assessment in Dessie, Ethiopia',
    journal: 'Scientific Reports',
    doi: '10.1038/s41598-025-21201-4',
    tag: 'Environmental Radioactivity'
  },
  {
    year: '2025',
    title: 'Assessment of radioactivity in soil samples from Wolaita Sodo town, Ethiopia: implications for environmental and public health',
    journal: 'Radiation Protection Dosimetry',
    doi: '10.1093/rpd/ncaf002',
    tag: 'Radiation Protection'
  },
  {
    year: '2023',
    title: 'Activity Concentration of Natural Radionuclides in Agricultural Soil, Fertilizer, their Transfer to Some Commonly Used Cereal Types, and Associated Health Hazards, Holeta, Ethiopia.',
    journal: 'Abyssinia Journal of Science and Technology',
    doi: '10.21203/rs.3.rs-2801551/v1',
    tag: 'NORM & Food'
  },
  {
    year: '2022',
    title: 'Investigating NORMs transfer factor in food items harvested from Gerado agricultural soil, and their related health hazards Dessie, Ethiopia',
    journal: 'International Journal of Environmental Analytical Chemistry',
    doi: '10.1080/03067319.2022.2136692',
    tag: 'NORM & Health'
  },
  {
    year: '2016',
    title: 'Natural Radio Activity Levels in Water and Soil at Kemessie Hot Spring, North-Eastern Ethiopia',
    journal: 'Radiation Science and Technology, Volume 2, Issue 1',
    doi: '10.11648/j.rst.20160201.11',
    tag: 'Environmental Radioactivity'
  },
  {
    year: '2026',
    title: 'Geological and climatic influences on natural radioactivity in drinking water and their health impacts: a study of Dessie and Kombolcha towns, Ethiopia',
    journal: 'Scientific Reports',
    doi: '10.1038/s41598-026-43834-9',
    tag: 'Environmental Radioactivity'
  }
];

const focusAreas = [
  { n: '01', title: 'Nuclear Reaction Modeling', text: 'Excitation functions, nuclear reaction cross sections, statistical models, EXFOR data and EMPIRE-based calculations.' },
  { n: '02', title: 'Environmental Radioactivity', text: 'Natural radionuclides, NORM, environmental gamma radiation, dose assessment and radiological risk.' },
  { n: '03', title: 'Radon Science', text: 'Indoor radon measurement, geological controls, radon potential, GIS mapping and health-risk assessment.' },
  { n: '04', title: 'Radiation Protection & Dosimetry', text: 'Patient and occupational exposure, diagnostic radiology dosimetry, optimization and quality assurance.' },
  { n: '05', title: 'Medical Radionuclides', text: 'Production routes and radionuclidic purity of medically relevant radionuclides, including Sc-47.' },
  { n: '06', title: 'Computational Physics', text: 'Scientific Python, GIS, numerical modeling and multiphysics approaches to radiation-related problems.' }
];

const timeline = [
  { date: 'PhD', title: 'PhD in Nuclear Physics', place: 'Addis Ababa University, Ethiopia' },
  { date: 'MSc', title: 'MSc in Nuclear Physics', place: 'Addis Ababa University, Ethiopia' },
  { date: 'BSc', title: 'BSc in Physics', place: 'University of Gondar, Ethiopia' },
  { date: 'Current', title: 'Assistant Professor of Nuclear Physics', place: 'Wollo University, Dessie, Ethiopia' }
];

export default function Home() {
  const [query, setQuery] = useState('');
  const filtered = publications.filter((p) =>
    `${p.title} ${p.journal} ${p.year} ${p.tag}`.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <main>
      <header className="site-header">
        <div className="container nav-wrap">
          <a className="brand" href="#top">HG<span>/</span>NUCLEAR</a>
          <nav>
            <a href="#research">Research</a>
            <a href="#publications">Publications</a>
            <a href="#timeline">Timeline</a>
            <a href="#teaching">Teaching</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <section id="top" className="hero section-pad">
        <div className="container hero-grid">
          <div>
            <div className="eyebrow">Assistant Professor of Nuclear Physics · Wollo University</div>
            <h1>Dr. Hailu<br /><em>Geremew</em></h1>
            <p className="hero-copy">
              Studying nuclear and radiation phenomena with applications in environmental protection, human health and nuclear medicine, from natural radioactivity and radon to nuclear reaction modeling and medical radionuclides.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#research">Explore research</a>
              <a className="btn btn-ghost" href="https://orcid.org/0000-0002-1028-2123" target="_blank" rel="noreferrer">ORCID ↗</a>
            </div>
          </div>
          <aside className="hero-panel hero-photo-panel">
            <div className="hero-photo-wrap">
              <img src="/hailu-geremew.jpg" alt="Dr. Hailu Geremew speaking at an academic event" className="hero-photo" />
              <div className="photo-badge">NUCLEAR PHYSICS · WOLLO UNIVERSITY</div>
            </div>
            <div className="hero-panel-copy">
              <div className="monogram">HG</div>
              <p>NUCLEAR PHYSICS<br />RADIATION SCIENCE</p>
              <div className="rule" />
              <div className="stats">
              <div><strong>8</strong><span>listed papers</span></div>
              <div><strong>3</strong><span>professional societies</span></div>
                <div><strong>3</strong><span>academic degrees</span></div>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="ticker"><div className="container ticker-inner">NUCLEAR PHYSICS <span>•</span> ENVIRONMENTAL RADIOACTIVITY <span>•</span> RADON <span>•</span> DOSIMETRY <span>•</span> MEDICAL RADIONUCLIDES</div></section>

      <section id="research" className="section-pad">
        <div className="container">
          <div className="section-heading"><span>01</span><h2>Research</h2></div>
          <div className="focus-grid">
            {focusAreas.map((item) => (
              <article className="focus-card" key={item.n}>
                <div className="card-no">{item.n}</div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>

          <div className="research-statement">
            <div>
              <div className="eyebrow">Current direction</div>
              <h3>From environmental measurement to computational nuclear science.</h3>
            </div>
            <p>
              My work brings together experimental measurements, radiological risk assessment and computational methods. A central direction is the study of how geology, environmental conditions and nuclear processes shape radiation exposure and radionuclide availability in Ethiopia.
            </p>
          </div>
        </div>
      </section>

      <section id="publications" className="section-pad section-muted">
        <div className="container">
          <div className="section-heading"><span>02</span><h2>Publications</h2></div>
          <div className="publication-toolbar">
            <div className="publication-count">Peer-reviewed research · {publications.length} records</div>
            <input aria-label="Search publications" placeholder="Search publications..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <div className="publication-list">
            {filtered.map((p, i) => (
              <article className="publication" key={`${p.doi}-${i}`}>
                <div className="pub-year">{p.year}</div>
                <div>
                  <div className="tag">{p.tag}</div>
                  <h3>{p.title}</h3>
                  <p>{p.journal}</p>
                  <a href={`https://doi.org/${p.doi}`} target="_blank" rel="noreferrer">DOI: {p.doi} ↗</a>
                </div>
              </article>
            ))}
            {filtered.length === 0 && <div className="empty">No publications match your search.</div>}
          </div>
        </div>
      </section>

      <section id="timeline" className="section-pad">
        <div className="container two-col">
          <div>
            <div className="section-heading"><span>03</span><h2>Education & appointments</h2></div>
            <div className="timeline">
              {timeline.map((item) => (
                <div className="timeline-item" key={item.title}>
                  <div className="timeline-dot" />
                  <div className="timeline-date">{item.date}</div>
                  <div><h3>{item.title}</h3><p>{item.place}</p></div>
                </div>
              ))}
            </div>
          </div>
          <div className="profile-card">
            <div className="profile-card-photo">
              <img src="/hailu-geremew.jpg" alt="Dr. Hailu Geremew" />
            </div>
            <div className="profile-card-content">
              <div className="eyebrow">Academic profile</div>
            <h3>Physics rooted in measurement, modeling and public health.</h3>
              <p>
                BSc in Physics from the University of Gondar, followed by MSc and PhD degrees in Nuclear Physics from Addis Ababa University. My current academic work at Wollo University combines teaching, postgraduate supervision and research in nuclear and radiation science.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="teaching" className="section-pad section-dark">
        <div className="container teaching-grid">
          <div>
            <div className="section-heading light"><span>04</span><h2>Teaching & supervision</h2></div>
            <p className="dark-copy">Courses and postgraduate research interests connect fundamental nuclear physics with practical radiation science.</p>
          </div>
          <div className="tag-cloud">
            {['Nuclear Physics', 'Radiation Dosimetry', 'Radiation Protection', 'Radiation Shielding', 'Nuclear Detection', 'Medical Physics', 'Atomic & Molecular Physics', 'Environmental Radioactivity', 'Nuclear Reaction Physics', 'Computational Physics'].map((t) => <span key={t}>{t}</span>)}
          </div>
        </div>
      </section>

      <section className="section-pad">
        <div className="container memberships">
          <div className="section-heading"><span>05</span><h2>Professional memberships</h2></div>
          <div className="membership-grid">
            <div>Ethiopian Space Science Society</div>
            <div>Ethiopian Nuclear Society</div>
            <div>Ethiopian Physical Society</div>
          </div>
        </div>
      </section>

      <section id="contact" className="contact section-pad">
        <div className="container contact-grid">
          <div>
            <div className="eyebrow">Get in touch</div>
            <h2>Research, teaching and collaboration.</h2>
            <p>Wollo University · Dessie, Ethiopia</p>
          </div>
          <div className="contact-links">
            <a href="mailto:hailu.geremew@wu.edu.et"><span>Institutional email</span>hailu.geremew@wu.edu.et ↗</a>
            <a href="mailto:kin.hailusg@gmail.com"><span>Private email</span>kin.hailusg@gmail.com ↗</a>
            <a href="tel:+251913123763"><span>Phone</span>+251 913 123 763 ↗</a>
            <a href="https://orcid.org/0000-0002-1028-2123" target="_blank" rel="noreferrer"><span>ORCID</span>0000-0002-1028-2123 ↗</a>
          </div>
        </div>
      </section>

      <footer><div className="container footer-inner"><span>© 2026 Dr. Hailu Geremew</span><span>Nuclear Physics · Wollo University</span></div></footer>
    </main>
  );
}
