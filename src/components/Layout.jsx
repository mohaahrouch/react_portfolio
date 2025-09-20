import React from 'react'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'
import Header from './Header'


export default function Layout() {
    return (
        <div className="app-root">
            <Header />
            <main className="main-content">
                <div className="container">
                    <Outlet />
                </div>
            </main>
            <Footer />
        </div>
    )
}