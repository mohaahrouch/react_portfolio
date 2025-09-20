import React from 'react'


export default function Contact() {
    return (
        <section className="contact">
            <h1>Get in touch</h1>
            <p>If you'd like to collaborate or hire me, send a message — or email hello@example.com</p>


            <form className="contact-form" onSubmit={(e) => { e.preventDefault(); alert('Thanks — contact form not wired up in scaffold') }}>
                <label>
                    Name
                    <input name="name" required />
                </label>
                <label>
                    Email
                    <input name="email" type="email" required />
                </label>
                <label>
                    Message
                    <textarea name="message" rows={6} required />
                </label>
                <button className="btn" type="submit">Send</button>
            </form>
        </section>
    )
}