import Image from "next/image";
import {
  MapPin,
  GitFork,
  GraduationCap,
  Boxes,
  Cloud,
  TestTubeDiagonal,
} from "lucide-react";
import { profile, skills } from "@/data/profile";
import { Header } from "@/components/Header";
import { ProjectIndex } from "@/components/ProjectIndex";
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section id="home" className="wrap hero">
          <div className="hero-copy">
            <p className="section-kicker role">{profile.role}</p>
            <h1>
              Dias <br />
              Sabit<span>.</span>
            </h1>
            <p className="intro">
              I build web applications and explore how AI can help engineers
              write, test and improve software.
            </p>
            <div className="actions flex flex-wrap items-center">
              <a className="primary" href="#projects">
                View projects
              </a>
              <a className="secondary" href={profile.github}>
                <GitFork size={17} />
                GitHub
              </a>
            </div>
            <p className="availability">
              <i /> Open to internship opportunities
            </p>
          </div>
          <figure className="art">
            <Image
              src="/terrain-study.png"
              alt="Procedural terrain study drawn as a cobalt wireframe landscape"
              priority
              width={1250}
              height={1000}
              sizes="(max-width: 740px) 92vw, 48vw"
            />
            <figcaption>
              <span>Terrain study</span>
              <span className="mono">Procedural mesh</span>
            </figcaption>
          </figure>
        </section>
        <ProjectIndex />
        <section className="section wrap split" id="about">
          <div>
            <p className="section-kicker">Background</p>
            <h2>
              About me<span>.</span>
            </h2>
          </div>
          <div className="reading">
            {profile.photo && (
              <Image
                className="portrait"
                src={profile.photo}
                alt="Dias Sabit"
                width={120}
                height={120}
              />
            )}
            <p>
              I’m a second-year Software Engineering student at Astana IT
              University. I enjoy turning a small, well-defined problem into
              something another person can use.
            </p>
            <p>
              My coursework ranges from Java design patterns to browser
              interfaces. I’m particularly interested in full-stack development,
              AI-powered products and the decisions that make software easier to
              maintain.
            </p>
            <div className="education">
              <GraduationCap aria-hidden />
              <div>
                <h3>Education</h3>
                <strong>{profile.university}</strong>
                <p>
                  {profile.degree}
                  <br />
                  {profile.year} · {profile.group}
                </p>
                <span>
                  <MapPin size={15} />
                  {profile.location}
                </span>
              </div>
            </div>
          </div>
        </section>
        <section id="skills" className="section wrap">
          <p className="section-kicker">Toolkit</p>
          <h2>
            Technical skills<span>.</span>
          </h2>
          <div className="skill-grid">
            {skills.map(([k, v]) => (
              <div key={k}>
                <h3>{k}</h3>
                <p>{v}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="learning" className="section wrap split">
          <div>
            <p className="section-kicker">Professional interests</p>
            <h2>
              Learning goals<span>.</span>
            </h2>
          </div>
          <div className="reading">
            <p>
              I want to get better at taking a prototype from a working local
              demo to a deployed product that people can rely on.
            </p>
            <ul className="goals">
              <li>
                <Cloud />
                <div>
                  <h3>Cloud and scale</h3>
                  <p>
                    Understand how identity, database rules and background jobs
                    behave when a service grows.
                  </p>
                </div>
              </li>
              <li>
                <TestTubeDiagonal />
                <div>
                  <h3>Software quality</h3>
                  <p>
                    Translate user workflows into regression tests and learn to
                    diagnose failures in CI.
                  </p>
                </div>
              </li>
              <li>
                <Boxes />
                <div>
                  <h3>SaaS and AI engineering</h3>
                  <p>
                    Build reliable subscription features and evaluate
                    AI-generated changes against clear acceptance criteria.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>
        <section id="workflow" className="section wrap split">
          <div>
            <p className="section-kicker">Engineering practice</p>
            <h2>
              Working with AI<span>.</span>
            </h2>
          </div>
          <div className="reading">
            <p>
              Codex assisted with the implementation of this portfolio. My
              approach is to give the tool a small feature, define how it should
              behave, and inspect the resulting diff.
            </p>
            <p>
              I’m interested in using AI for planning, generating initial code,
              debugging, refactoring and drafting documentation. Code review and
              tests give me a way to challenge a suggestion before I rely on it.
            </p>
          </div>
        </section>
        <section id="contact" className="section wrap contact">
          <div>
            <p className="section-kicker">Contact</p>
            <h2>
              Let’s work together<span>.</span>
            </h2>
            <p>I’m open to software engineering internships.</p>
          </div>
          <div className="actions">
            <a className="primary" href={profile.github}>
              <GitFork size={18} />
              Find me on GitHub
            </a>
            {profile.email && <a href={"mailto:" + profile.email}>Email</a>}
            {profile.telegram && <a href={profile.telegram}>Telegram</a>}
            {profile.linkedin && <a href={profile.linkedin}>LinkedIn</a>}
          </div>
        </section>
      </main>
      <footer className="wrap">
        <span>© {new Date().getUTCFullYear()} Dias Sabit</span>
        <a href={profile.github}>GitHub</a>
      </footer>
    </>
  );
}
