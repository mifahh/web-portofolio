import { motion } from 'framer-motion';
import { useEffect } from 'react';

const projects = [
  {
    image: 'assets/project-demo-anime-chat.png',
    alt: 'Demo Anime Chat',
    tags: ['vue.js', 'pinia', 'tailwindcss', 'typescript'],
    title: 'Demo Anime Chat',
    desc: 'Sebuah demo chat yang bertema anime dengan referensi desain mengambil dari sakuga VFX. Terdapat fitur login yang pasti berhasil, juga username yang selalu diingat melalui pinia dengan mengambil nama sebelum @ pada email.',
    links: [
      { href: 'https://github.com/mifahh/Porto-demo-chat', label: 'Source Code', icon: 'github' },
      { href: 'https://mifahh.github.io/Porto-demo-chat/', label: 'Live Demo', icon: 'external' },
    ],
  },
  {
    image: 'assets/project-rekam-medis.png',
    alt: 'Rekam Medis Digital',
    tags: ['vue.js', 'Node.js', 'Laravel', 'MySQL'],
    title: 'Rekam Medis dan Invoice Digital',
    desc: 'Rekam Medis dan Invoice digital klinik hewan, yang dapat mencatat mulai beberapa pemeriksaan. Lalu sistem juga disertai manajemen data pemilik dan pasien, juga manajemen operasional klinik. Web ini responsive baik untuk mobile phone, tablet dan pc.',
    links: [
      { href: 'https://k-oneanimalcare.web.id', label: 'Live Demo', icon: 'external' },
    ],
  },
  {
    image: 'assets/project-sistem-manajemen-data-lppm.png',
    alt: 'Sistem Manajemen Data LPPM',
    tags: ['Laravel', 'MySQL'],
    title: 'Sistem Manajemen Data LPPM',
    desc: 'Website untuk manajemen data Lembaga Penelitian & Pengabdian kampus Telkom University Surabaya. Memiliki fitur import, export excel, serta filter table. dapat converting juga dari table web ke csv, excel, pdf, word maupun cetak langsung.',
    links: [],
  },
  {
    image: 'assets/project-anime-prayer.png',
    alt: 'Anime Prayer',
    tags: ['React.js', 'Node.js', 'Rust', 'Tauri'],
    title: 'Anime Prayer',
    desc: 'Sebuah Desktop App yang dapat mengingatkan jadwal sholat, terdapat fitur yakni custom image, sound, text pengingat, lokasi serta timezone. Aplikasi juga dapat automatis bekerja saat startup atau komputer baru menyala serta tidak hilang atau tetap bekerja di background jika aplikasi ditutup.',
    links: [
      { href: 'https://github.com/mifahh/AnimePrayer', label: 'Source Code', icon: 'github' },
    ],
  },
  {
    image: 'assets/project-youtube.png',
    alt: 'Youtube TMDB API',
    tags: ['PHP', 'Django', 'Python'],
    title: 'Sistem Rekomendasi video youtube',
    desc: 'Sebuah website yang dapat merekomendasikan sebuah video menggunakan AI, data video yang diambil ialah berasal dari TMDB API atau dataset.',
    links: [
      { href: 'https://github.com/mifahh/youtube', label: 'Source Code', icon: 'github' },
    ],
  },
];

const icons: Record<string, React.ReactNode> = {
  external: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  ),
  github: (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
      <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22" />
    </svg>
  ),
};

export default function Projects() {
  // Pin section Projects di layar saat discroll, lalu geser kartu kanan → kiri.
  // Section tetap menempel sampai scroll horizontal mencapai ujung (semua kartu tampil).
  useEffect(() => {
    const wrap = document.querySelector<HTMLElement>('.projects-scroll-wrap');
    const track = document.querySelector<HTMLElement>('.projects-track');
    const stage = document.querySelector<HTMLElement>('.projects-pin-stage');
    const spacer = document.querySelector<HTMLElement>('.projects-pin-spacer');
    if (!wrap || !track || !stage || !spacer) return undefined;

    let pinStart = 0;
    let maxScroll = 0;
    let ticking = false;

    const measure = () => {
      // Tangkap posisi dokumen asli (belum pernah menempel)
      pinStart = window.scrollY + stage.getBoundingClientRect().top;
      maxScroll = Math.max(track.scrollWidth - wrap.clientWidth, 0);
      // Spacer = 1 viewport + jarak scroll horizontal penuh,
      // agar stage menempel tepat sampai semua kartu tergeser ke ujung.
      spacer.style.height = maxScroll > 0
        ? `${window.innerHeight + maxScroll}px`
        : '0';
      update();
    };

    const update = () => {
      if (maxScroll === 0) {
        wrap.scrollLeft = 0;
        ticking = false;
        return;
      }
      const progress = Math.min(
        Math.max((window.scrollY - pinStart) / maxScroll, 0),
        1,
      );
      wrap.scrollLeft = progress * maxScroll;
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure, { passive: true });
    window.addEventListener('load', measure, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
      window.removeEventListener('load', measure);
      spacer.style.height = '';
    };
  }, []);

  return (
    <section className="projects" id="projects">
      <div className="container">
        <motion.div
          className="reveal"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">Proyek</span>
          <h2 className="section-title">Karya terpilih</h2>
          <p className="section-desc">
            Beberapa proyek terbaik yang telah saya kerjakan.
          </p>
        </motion.div>

        <div className="projects-pin-spacer">
          <div className="projects-pin-stage">
            <div className="projects-scroll-wrap">
              <div className="projects-track">
                {projects.map((project, index) => (
                  <motion.div
                    className="project-card reveal"
                    key={project.title}
                    whileInView={{ opacity: 1, y: 0 }}
                    initial={{ opacity: 0, y: 20 }}
                    transition={{ duration: 0.5, delay: index * 0.08 }}
                  >
                    <div className="project-thumb">
                      <img src={project.image} alt={project.alt} />
                    </div>
                    <div className="project-body">
                      <div className="project-tags">
                        {project.tags.map((tag) => (
                          <span className="project-tag" key={tag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.desc}</p>
                      {project.links.length > 0 && (
                        <div className="project-links">
                          {project.links.map((link) => (
                            <a href={link.href} className="project-link" key={link.label} target="_blank" rel="noopener noreferrer">
                              {icons[link.icon]}
                              {link.label}
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
