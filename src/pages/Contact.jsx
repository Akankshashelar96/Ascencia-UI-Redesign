import '../styles/Contact.css';

const Contact = () => {
    return (
        <div className="contact-page">
            <div className="contact-hero">
                <div className="container">
                    <h1>Contact Us</h1>
                    <p>We'd love to hear from you. Get in touch with us today.</p>
                </div>
            </div>

            <div className="container contact-container">
                <div className="contact-info">
                    <h2>Get In Touch</h2>
                    <p>
                        Have questions about our programs or admissions process? Our team is here to help.
                        Reach out to us via phone, email, or visit our campus.
                    </p>

                    <div className="info-item">
                        <span className="icon">📍</span>
                        <div>
                            <h3>Address</h3>
                            <p>Ascencia Business School<br />Saint Julian's, Malta</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <span className="icon">📞</span>
                        <div>
                            <h3>Phone</h3>
                            <p>+356 1234 5678</p>
                        </div>
                    </div>

                    <div className="info-item">
                        <span className="icon">✉️</span>
                        <div>
                            <h3>Email</h3>
                            <p>admissions@ascencia.mt</p>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="map-placeholder">
                        Map Integration Placeholder
                    </div>
                </div>

                <div className="contact-form-wrapper">
                    <h2>Send us a Message</h2>
                    <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                        <div className="form-group">
                            <label htmlFor="name">Full Name</label>
                            <input type="text" id="name" placeholder="John Doe" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="email">Email Address</label>
                            <input type="email" id="email" placeholder="john@example.com" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="subject">Subject</label>
                            <input type="text" id="subject" placeholder="Admissions Inquiry" />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea id="message" rows="5" placeholder="How can we help you?"></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary btn-block">Send Message</button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Contact;
