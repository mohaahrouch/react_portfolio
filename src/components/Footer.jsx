import React from 'react'


export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container">
                <p>© {new Date().getFullYear()} Moha — Built with React + Vite + Love</p>
            </div>
        </footer>
    )
}