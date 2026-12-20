import Image from "next/image";
import { getProjects } from "@/lib/database";
import { CollaborationHighlights } from "@/components/collaboration-highlights";
import { ProjectGallery } from "@/components/project-gallery";
import { SiteNavigation } from "@/components/site-navigation";
import { SocialIcon, type SocialPlatform } from "@/components/social-icon";

const skills = [
  {
    title: "Frontend",
    icon: "</>",
    items: ["HTML", "CSS", "JavaScript", "Responsive Design"],
  },
  {
    title: "Backend",
    icon: "{ }",
    items: ["Laravel", "PHP", "REST API"],
  },
  {
    title: "Database",
    icon: "01",
    items: ["MySQL", "Perancangan ERD"],
  },
  {
    title: "Tools & Design",
    icon: "✳",
    items: ["Figma", "Git & GitHub", "VS Code", "Canva"],
  },
];

const socialLinks = [
  {
    label: "GitHub",
    href: "https://github.com/ErfanMaulana",
    platform: "github",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/erfan-maulana-7a94a42b2/",
    platform: "linkedin",
  },
  {
    label: "Instagram",
    href: "https://instagram.com/erfanmaulana89",
    platform: "instagram",
  },
  {
    label: "Email",
    href: "mailto:erf4nmaulana@gmail.com",
    platform: "email",
  },
] satisfies { label: string; href: string; platform: SocialPlatform }[];

export const dynamic = "force-dynamic";

export default function Home() {
  const projects = getProjects();

  return (
    <main>
      <SiteNavigation />
      <section className="hero" id="home" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">PORTOFOLIO · 2026</p>
          <h1 className="hero-name" id="hero-title">
            ERFAN<span className="hero-mark">®</span>
          </h1>
          <p className="hero-role">Web Developer <span>&</span> UI/UX Designer</p>
        </div>

        <div className="hero-portrait">
          <Image
            src="/profil.png"
            alt="Erfan Eka Maulana"
            fill
            priority
            sizes="(max-width: 700px) 90vw, 48vw"
            className="hero-image"
          />
        </div>

        <p className="hero-note hero-note-left">
          Mahasiswa Informatika yang senang membangun website dan merancang
          pengalaman digital yang mudah digunakan.
        </p>
        <p className="hero-note hero-note-right">
          Berangkat dari ide, dirancang dengan teliti, lalu diwujudkan menjadi
          produk yang bermanfaat.
        </p>

        <div className="hero-bottom">
          <span>Ciamis, Jawa Barat, Indonesia</span>
          <a href="#about">Gulir untuk mengenal saya <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className="about section-wrap" id="about" aria-labelledby="about-title">
        <div className="about-heading">
          <p className="eyebrow">TENTANG SAYA</p>
          <h2 className="section-title" id="about-title">
            Merancang dengan rasa ingin tahu. Membangun dengan tujuan.
          </h2>
          <a className="text-link" href="#journey">
            Lihat perjalanan saya <span aria-hidden="true">↘</span>
          </a>
        </div>

        <div className="about-content">
          <div className="about-photo">
            <Image
              src="/profil.png"
              alt="Foto profil Erfan Eka Maulana"
              fill
              sizes="(max-width: 760px) 100vw, 48vw"
              className="about-image"
            />
            <span className="photo-caption">ERFAN EKA MAULANA · DEVELOPER</span>
          </div>
          <div className="about-copy">
            <p>
              Saya Erfan, mahasiswa Informatika Universitas Siliwangi yang
              tertarik pada web development dan UI/UX design. Saya menikmati
              proses mengubah kebutuhan menjadi sistem dan antarmuka yang
              terasa jelas, rapi, serta nyaman digunakan.
            </p>
            <p>
              Saya pernah mengerjakan proyek dengan Laravel, merancang
              antarmuka di Figma, dan berkolaborasi dalam tim. Saat ini saya
              terus memperdalam kemampuan frontend maupun backend untuk tumbuh
              sebagai web developer.
            </p>
            <div className="about-facts">
              <span><strong>01</strong> Berpikir sistematis</span>
              <span><strong>02</strong> Berorientasi pada pengguna</span>
              <span><strong>03</strong> Terbuka untuk berkolaborasi</span>
            </div>
          </div>
        </div>
      </section>

      <section className="journey section-wrap" id="journey" aria-labelledby="journey-title">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">PENGALAMAN & PENDIDIKAN</p>
            <h2 className="section-title" id="journey-title">
              Belajar, bekerja, dan terus bertumbuh.
            </h2>
          </div>
          <p className="section-aside">
            Setiap pengalaman menjadi kesempatan untuk berkontribusi dan
            memahami bagaimana teknologi membantu orang.
          </p>
        </div>

        <div className="journey-grid">
          <article className="journey-card" id="experience">
            <div className="journey-card-top">
              <span className="card-icon" aria-hidden="true">↗</span>
              <span className="journey-date">2025 — 2026</span>
            </div>
            <p className="eyebrow">PENGALAMAN</p>
            <h3>IT Support</h3>
            <p className="journey-place">SAKATA Innovation Center · Tasikmalaya</p>
            <ul>
              <li>Mengelola data peserta pelatihan Koding dan Kecerdasan Artifisial.</li>
              <li>Membantu fasilitator dalam kegiatan pelatihan.</li>
              <li>Membuat website katalog produk.</li>
            </ul>
            <div className="tag-row" aria-label="Tools yang digunakan">
              <span>Figma</span><span>Canva</span><span>VS Code</span><span>Scratch</span>
            </div>
          </article>

          <article className="journey-card education-card" id="education">
            <div className="journey-card-top">
              <span className="card-icon" aria-hidden="true">✳</span>
              <span className="journey-date">2026 — sekarang</span>
            </div>
            <p className="eyebrow">PENDIDIKAN</p>
            <h3>Informatika</h3>
            <p className="journey-place">Universitas Siliwangi · Tasikmalaya</p>
            <p className="education-copy">
              Menempuh pendidikan Sarjana dengan minat pada pengembangan
              aplikasi web, perancangan sistem, serta desain antarmuka.
            </p>
            <div className="tag-row">
              <span>Web Development</span><span>UI/UX</span><span>Figma</span>
            </div>
          </article>
        </div>
      </section>

      <section className="skills section-wrap" id="skills" aria-labelledby="skills-title">
        <div className="section-heading-row">
          <div>
            <p className="eyebrow">YANG SAYA KERJAKAN</p>
            <h2 className="section-title" id="skills-title">
              Dari ide awal hingga siap digunakan.
            </h2>
          </div>
          <p className="section-aside">
            Saya memadukan kemampuan teknis dan perhatian pada pengalaman
            pengguna untuk membangun solusi yang utuh.
          </p>
        </div>

        <div className="skills-grid">
          {skills.map((skill) => (
            <article className="skill-card" key={skill.title}>
              <span className="skill-icon" aria-hidden="true">{skill.icon}</span>
              <h3>{skill.title}</h3>
              <div className="skill-tags">
                {skill.items.map((item) => <span key={item}>{item}</span>)}
              </div>
            </article>
          ))}
        </div>
        <div className="soft-skills">
          <span className="eyebrow">CARA SAYA BEKERJA</span>
          <p>Problem solving <i>·</i> Logika pemrograman <i>·</i> Perancangan sistem <i>·</i> Kolaborasi</p>
        </div>
      </section>

      <ProjectGallery projects={projects} />

      <CollaborationHighlights />

      <section className="faq section-wrap" aria-labelledby="faq-title">
        <div className="faq-intro">
          <p className="eyebrow">FAQ</p>
          <h2 className="section-title" id="faq-title">
            Beberapa hal yang mungkin ingin kamu tahu.
          </h2>
          <p>
            Belum menemukan jawaban? Silakan hubungi saya secara langsung.
          </p>
        </div>
        <div className="faq-list">
          <details className="faq-item" open>
            <summary>Apa fokus utama Erfan saat ini?</summary>
            <p>
              Saya mahasiswa Informatika Universitas Siliwangi yang berfokus
              mengembangkan kemampuan web development dan UI/UX design.
            </p>
          </details>
          <details className="faq-item">
            <summary>Proyek apa saja yang pernah dikerjakan?</summary>
            <p>
              Saya pernah berkontribusi pada website LSP SMKN 1 Ciamis dan
              mengembangkan website POS Cafe Engineering.
            </p>
          </details>
          <details className="faq-item">
            <summary>Teknologi dan tools apa yang digunakan?</summary>
            <p>
              Beberapa tools yang saya gunakan antara lain Laravel, HTML, CSS,
              JavaScript, MySQL, Figma, Git, dan Visual Studio Code.
            </p>
          </details>
          <details className="faq-item">
            <summary>Bagaimana memulai diskusi kolaborasi?</summary>
            <p>
              Kirimkan pesan ke{" "}
              <a href="mailto:erf4nmaulana@gmail.com">erf4nmaulana@gmail.com</a>
              {" "}dengan sedikit konteks tentang ide atau kesempatan yang ingin
              dibicarakan.
            </p>
          </details>
        </div>
      </section>

      <section className="contact section-wrap" id="contact" aria-labelledby="contact-title">
        <div className="contact-panel">
          <div className="contact-swoop" aria-hidden="true" />
          <p className="eyebrow">ADA IDE YANG INGIN DIWUJUDKAN?</p>
          <h2 id="contact-title">Mari buat sesuatu<br />yang bermakna.</h2>
          <p className="contact-copy">
            Saya terbuka untuk berbincang tentang proyek, kesempatan, atau
            kolaborasi baru.
          </p>
          <a className="button button-dark" href="mailto:erf4nmaulana@gmail.com">
            Hubungi saya <span aria-hidden="true">↗</span>
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-top">
          <a className="footer-name" href="#home">ERFAN<span>®</span></a>
          <p>Web Developer & UI/UX Designer<br />Ciamis, Jawa Barat, Indonesia</p>
          <div className="footer-socials" aria-label="Media sosial">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.platform === "email" ? undefined : "_blank"}
                rel={link.platform === "email" ? undefined : "noreferrer"}
                aria-label={link.label}
                title={link.label}
              >
                <SocialIcon platform={link.platform} />
              </a>
            ))}
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Erfan Eka Maulana</span>
          <a href="/CV%20Erfan_Eka_Maulana.pdf" download>
            Unduh CV <span aria-hidden="true">↓</span>
          </a>
          <a href="#home">Kembali ke atas ↑</a>
        </div>
      </footer>
    </main>
  );
}
