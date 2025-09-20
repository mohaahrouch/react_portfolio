import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
    return (


        
        <section className="home">
            <div className="hero">
                <div className="hero-left">
                    <h1>Hi, I'm Moha — Full‑Stack Web Developer</h1>
                    <p>
                        I build accessible, performant web applications. I enjoy working with React, Node.js,
                        and modern workflows.
                    </p>
                    <div className="cta">
                        <Link to="/projects" className="btn">See projects</Link>
                        <Link to="/contact" className="btn ghost">Contact me</Link>
                    </div>
                </div>
                <div className="hero-right">
                    <div className="avatar">A</div>
                </div>
            </div>




            <section className="skills">
                <h2>Core skills</h2>
                <ul className="skill-list">
                    <li>React</li>
                    <li>Node.js / Express</li>
                    <li>Postgres / MongoDB</li>
                    <li>TypeScript (optional)</li>
                    <li>Testing / CI</li>
                </ul>
            </section>
        </section>
    )
}