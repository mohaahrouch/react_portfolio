import React, { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'


export default function Header() {
const [open, setOpen] = useState(false)
return (
<header className="site-header">
<div className="container header-inner">
<Link to="/" className="brand">Moha</Link>


<nav className={`nav ${open ? 'open' : ''}`} aria-label="Main navigation">
<NavLink to="/" end className={({isActive}) => isActive ? 'active' : ''}>Home</NavLink>
<NavLink to="/about" className={({isActive}) => isActive ? 'active' : ''}>About</NavLink>
<NavLink to="/projects" className={({isActive}) => isActive ? 'active' : ''}>Projects</NavLink>
<NavLink to="/contact" className={({isActive}) => isActive ? 'active' : ''}>Contact</NavLink>
</nav>


<button className="nav-toggle" onClick={() => setOpen(prev => !prev)} aria-expanded={open} aria-label="Toggle navigation">
☰
</button>
</div>
</header>
)
}