import { useRef } from 'react'
import {
    Linkedin, Github, ExternalLink, Award, Mail, ChevronRight,
    Briefcase, GraduationCap, Sparkles, ArrowUpRight, Rocket, BarChart3,
    MapPin, Target, TrendingUp, Lightbulb, Search, Play
} from 'lucide-react'
import { motion, useInView } from 'framer-motion'
import {
    ABOUT, EXPERIENCE, SKILLS, TOOLS, METRICS,
    AWARDS, PRODUCT_TEARDOWNS, PERSONAL_PROJECTS, EDUCATION, CERTIFICATIONS
} from '../data/portfolioData'

/* ---- Animated Counter ---- */
function Counter({ value, label }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-50px' })
    return (
        <motion.div
            ref={ref}
            className="metric-item glass-card"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
        >
            <div className="metric-value gradient-text">{value}</div>
            <div className="metric-label">{label}</div>
        </motion.div>
    )
}

/* ---- Section Wrapper ---- */
function Section({ id, children, className = '' }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })
    return (
        <section id={id} ref={ref} className={className}>
            <motion.div
                className="container"
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7 }}
            >
                {children}
            </motion.div>
        </section>
    )
}

function Home() {
    const fadeIn = {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.6 }
    }

    return (
        <div className="app">
            {/* Background Orbs */}
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />

            {/* Navigation */}
            <nav className="glass-nav">
                <div className="container">
                    <motion.a
                        href="#"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        style={{ fontWeight: 800, fontSize: '1.15rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                    >
                        <span className="gradient-text">TT</span>
                        <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem', fontWeight: 500 }}>/ Product</span>
                    </motion.a>
                    <div className="nav-links">
                        <a href="#about" className="nav-link">About</a>
                        <a href="#experience" className="nav-link">Experience</a>
                        <a href="#skills" className="nav-link">Skills</a>
                        <a href="#tools" className="nav-link">Tools</a>
                        <a href="#projects" className="nav-link">Projects</a>
                        <a href="#contact" className="nav-link">Contact</a>
                    </div>
                </div>
            </nav>

            <main>
                {/* ---- Hero ---- */}
                <section className="hero">
                    <div className="container">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6 }}
                        >
                            <img
                                src={ABOUT.profilePhoto}
                                alt={ABOUT.name}
                                className="profile-photo"
                                onError={(e) => { e.target.style.display = 'none' }}
                            />
                        </motion.div>
                        <motion.div {...fadeIn}>
                            <div className="hero-tag">
                                <Sparkles size={16} />
                                Hey, I'm {ABOUT.name.split(' ')[0]}
                            </div>
                            <h1>
                                A Product Manager Who<br />
                                <span className="gradient-text">Ships At Scale</span>
                            </h1>
                            <p className="hero-subtitle gradient-text">{ABOUT.title}</p>
                            <div className="hero-location">
                                <MapPin size={16} /> Based in {ABOUT.location}
                            </div>
                            <div className="hero-btns">
                                <a href="#experience" className="btn-primary">
                                    View My Work
                                </a>
                                <a href={ABOUT.linkedin} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    <Linkedin size={18} /> LinkedIn
                                </a>
                                <a href={`mailto:${ABOUT.email}`} className="btn-secondary">
                                    Get In Touch
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </section>

                {/* ---- Metrics Strip ---- */}
                <Section id="metrics">
                    <div className="metrics-grid">
                        {METRICS.map((m, i) => (
                            <Counter key={i} value={m.value} label={m.label} />
                        ))}
                    </div>
                </Section>

                {/* ---- About ---- */}
                <Section id="about">
                    <div className="section-label"><Sparkles size={14} /> About Me</div>
                    <h2 className="section-title">Passionate about building <span className="gradient-text">impactful products</span></h2>
                    <p className="about-desc">{ABOUT.summary}</p>
                    <div className="about-cards-grid">
                        <motion.div className="glass-card capability-card" whileHover={{ y: -4 }}>
                            <div className="capability-icon"><Target size={20} /></div>
                            <h3>Product Strategy</h3>
                            <p>Defining vision, roadmaps & OKRs</p>
                        </motion.div>
                        <motion.div className="glass-card capability-card" whileHover={{ y: -4 }}>
                            <div className="capability-icon"><Search size={20} /></div>
                            <h3>User Research</h3>
                            <p>Interviews, surveys & data analysis</p>
                        </motion.div>
                        <motion.div className="glass-card capability-card" whileHover={{ y: -4 }}>
                            <div className="capability-icon"><TrendingUp size={20} /></div>
                            <h3>Growth & Metrics</h3>
                            <p>Funnel optimization & A/B testing</p>
                        </motion.div>
                        <motion.div className="glass-card capability-card" whileHover={{ y: -4 }}>
                            <div className="capability-icon"><Lightbulb size={20} /></div>
                            <h3>Innovation</h3>
                            <p>0-to-1 product development</p>
                        </motion.div>
                    </div>
                </Section>

                {/* ---- Experience ---- */}
                <Section id="experience">
                    <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Briefcase size={14} /> Career Journey</div>
                        <h2 className="section-title">Professional <span className="gradient-text">Experience</span></h2>
                    </div>
                    <div className="timeline">
                        {EXPERIENCE.map((exp, idx) => (
                            <motion.div
                                key={idx}
                                className="timeline-card glass-card"
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="timeline-dot" />
                                <div className="timeline-header">
                                    <div>
                                        <h3 className="timeline-role">{exp.role}</h3>
                                        <p className="timeline-company">
                                            {exp.company} <span>| {exp.location}</span>
                                        </p>
                                    </div>
                                    <span className="timeline-period">{exp.period}</span>
                                </div>
                                <ul className="timeline-points">
                                    {exp.points.map((p, i) => (
                                        <li key={i}>
                                            <ChevronRight size={14} />
                                            <span>{p}</span>
                                        </li>
                                    ))}
                                </ul>
                                {exp.outcomes && (
                                    <>
                                        <div className="outcomes-label">Key Outcomes</div>
                                        <ul className="timeline-points">
                                            {exp.outcomes.map((o, i) => (
                                                <li key={i}>
                                                    <ChevronRight size={14} />
                                                    <span>{o}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </Section>



                {/* ---- Skills ---- */}
                <Section id="skills">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Sparkles size={14} /> Expertise</div>
                        <h2 className="section-title">Skills & <span className="gradient-text">Competencies</span></h2>
                    </div>
                    <div className="skills-grid">
                        {Object.entries(SKILLS).map(([category, items], idx) => (
                            <motion.div
                                key={idx}
                                className="glass-card skill-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <h3 className="gradient-text">{category}</h3>
                                <div className="skill-pills">
                                    {items.map(item => (
                                        <span key={item} className="skill-pill">{item}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Section>

                {/* ---- Tools ---- */}
                <Section id="tools">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Sparkles size={14} /> Toolkit</div>
                        <h2 className="section-title">Tools I <span className="gradient-text">Use</span></h2>
                        <p className="section-subtitle" style={{ margin: '0 auto' }}>The platforms and software I use daily to ship great products.</p>
                    </div>
                    <div className="tools-grid">
                        {TOOLS.map((tool, idx) => (
                            <motion.div
                                key={idx}
                                className="glass-card tool-item"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                whileHover={{ y: -4 }}
                            >
                                <img
                                    src={`https://cdn.simpleicons.org/${tool.icon}/${tool.color.replace('#', '')}`}
                                    alt={tool.name}
                                    loading="lazy"
                                />
                                <span>{tool.name}</span>
                            </motion.div>
                        ))}
                    </div>
                </Section>

                {/* ---- Product Teardowns ---- */}
                <Section id="teardowns">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Sparkles size={14} /> Analysis</div>
                        <h2 className="section-title">Product <span className="gradient-text">Teardowns</span></h2>
                    </div>
                    <div className="teardown-grid">
                        {PRODUCT_TEARDOWNS.map((item, idx) => (
                            <motion.a
                                key={idx}
                                href={item.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="glass-card teardown-card"
                                style={{ textDecoration: 'none', color: 'inherit' }}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <div className="thumbnail" style={{ padding: 0 }}>
                                    <img
                                        src={item.thumbnail}
                                        alt={item.title}
                                        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                    />
                                </div>
                                <div>
                                    <span className="teardown-badge">{item.platform}</span>
                                    <h3>{item.title}</h3>
                                    <p>{item.desc}</p>
                                </div>
                                <span className="teardown-link gradient-text">
                                    Read Analysis <ArrowUpRight size={16} />
                                </span>
                            </motion.a>
                        ))}
                    </div>
                </Section>

                {/* ---- Personal Projects ---- */}
                <Section id="projects">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Rocket size={14} /> Projects</div>
                        <h2 className="section-title">Personal <span className="gradient-text">Projects</span></h2>
                    </div>
                    {PERSONAL_PROJECTS.map((project, idx) => (
                        <motion.div
                            key={idx}
                            className="glass-card project-card"
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="project-info">
                                <h3>{project.title}</h3>
                                <p>{project.desc}</p>
                                <div className="project-tech">
                                    {project.tech.map(t => (
                                        <span key={t}>{t}</span>
                                    ))}
                                </div>
                                <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                                    {project.videoUrl && (
                                        <a href={project.videoUrl} target="_blank" rel="noopener noreferrer" className="btn-primary" style={{ width: 'fit-content' }}>
                                            <Play size={16} /> Watch Demo
                                        </a>
                                    )}
                                </div>
                            </div>
                            <a href={project.videoUrl || '#'} target="_blank" rel="noopener noreferrer" className="project-media" style={{ textDecoration: 'none', position: 'relative', overflow: 'hidden' }}>
                                <img
                                    src={project.thumbnail}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover', position: 'absolute', inset: 0 }}
                                />
                                <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', color: 'white' }}>
                                    <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(0,0,0,0.4)', backdropFilter: 'blur(10px)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 0.8rem', border: '1px solid rgba(255,255,255,0.2)' }}>
                                        <Play size={28} style={{ marginLeft: '3px' }} />
                                    </div>
                                    <p style={{ fontSize: '0.85rem', fontWeight: 600, opacity: 0.9 }}>Watch App Demo</p>
                                </div>
                            </a>
                        </motion.div>
                    ))}
                </Section>

                {/* ---- Awards ---- */}
                <Section id="awards">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Award size={14} /> Recognition</div>
                        <h2 className="section-title">Awards & <span className="gradient-text">Achievements</span></h2>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', flexWrap: 'wrap' }}>
                        {AWARDS.map((award, idx) => (
                            <motion.div
                                key={idx}
                                className="glass-card award-card"
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                            >
                                <div className="award-icon">
                                    <Award size={48} />
                                </div>
                                <h3>{award.title}</h3>
                                <p className="award-date gradient-text">{award.date}</p>
                                <p>{award.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </Section>

                {/* ---- Certifications ---- */}
                <Section id="certifications">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><Award size={14} /> Certifications</div>
                        <h2 className="section-title">Professional <span className="gradient-text">Certifications</span></h2>
                    </div>
                    <div className="cert-grid">
                        {CERTIFICATIONS.map((cert, idx) => (
                            <motion.div
                                key={idx}
                                className="glass-card cert-card"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                whileHover={{ y: -4 }}
                            >
                                <div className="cert-image">
                                    <img src={cert.image} alt={cert.title} />
                                </div>
                                <div className="cert-content">
                                    <h3>{cert.title}</h3>
                                    <p className="cert-issuer">{cert.issuer}</p>
                                    <p className="cert-date gradient-text">{cert.date}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </Section>

                {/* ---- Education ---- */}
                <Section id="education">
                    <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
                        <div className="section-label" style={{ justifyContent: 'center' }}><GraduationCap size={14} /> Education</div>
                        <h2 className="section-title">Academic <span className="gradient-text">Foundation</span></h2>
                    </div>
                    <motion.div
                        className="glass-card education-card"
                        whileHover={{ y: -4 }}
                    >
                        <GraduationCap size={56} style={{ color: 'var(--accent-start)', opacity: 0.6, flexShrink: 0 }} />
                        <div>
                            <h3>{EDUCATION.degree}</h3>
                            <p className="edu-institution">{EDUCATION.institution}</p>
                            <p className="edu-period">{EDUCATION.period}</p>
                        </div>
                    </motion.div>
                </Section>
            </main>

            {/* ---- Footer ---- */}
            <footer id="contact" className="footer">
                <div className="container">
                    <h2>Let's Build <span className="gradient-text">Together</span>.</h2>
                    <div className="footer-socials">
                        <motion.a
                            href={ABOUT.linkedin}
                            target="_blank"
                            className="social-link"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Linkedin size={22} />
                        </motion.a>
                        <motion.a
                            href={ABOUT.github}
                            target="_blank"
                            className="social-link"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Github size={22} />
                        </motion.a>
                        <motion.a
                            href={`mailto:${ABOUT.email}`}
                            className="social-link"
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.95 }}
                        >
                            <Mail size={22} />
                        </motion.a>
                    </div>
                    <p className="footer-copy">
                        &copy; 2025 Tania Tahseen | {ABOUT.location}. Built with React & Vite.
                    </p>
                </div>
            </footer>
        </div>
    )
}

export default Home
