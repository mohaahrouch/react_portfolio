import React from 'react'


const demoProjects = [
    { id: 1, title: 'Task Manager', tech: 'React • Node • Postgres', desc: 'Full CRUD app with authentication.' },
    { id: 2, title: 'E‑commerce demo', tech: 'React • Stripe • Express', desc: 'Product catalogue and checkout flow.' },
    { id: 3, title: 'Realtime chat', tech: 'React • Socket.IO', desc: 'Lightweight chat with rooms and presence.' }
]


export default function Projects() {
    return (
        <section className="projects">
            <h1>Projects</h1>
            <div className="projects-grid">
                {demoProjects.map(p => (
                    <article key={p.id} className="project-card">
                        <h3>{p.title}</h3>
                        <p className="meta">{p.tech}</p>
                        <p>{p.desc}</p>
                        <div className="project-actions">
                            <button className="btn small">View</button>
                            <button className="btn small ghost">Code</button>
                        </div>
                    </article>
                ))}
            </div>
        </section>
    )
}