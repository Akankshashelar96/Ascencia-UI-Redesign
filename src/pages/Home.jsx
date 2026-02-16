import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
    return (
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content container">
                    <h1>Shape Your Future with Excellence</h1>
                    <p>
                        Join Ascencia Business School and embark on a journey of innovation, leadership, and global success.
                        Discover programs designed for the leaders of tomorrow.
                    </p>
                    <div className="hero-buttons">
                        <Link to="/contact" className="btn btn-primary">Apply Now</Link>
                        <Link to="/about" className="btn btn-outline">Learn More</Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features section-padding">
                <div className="container">
                    <div className="section-header">
                        <h2>Why Choose Ascencia?</h2>
                        <p>We provide a world-class learning environment tailored to your success.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-card">
                            <div className="icon">🎓</div>
                            <h3>Global recognition</h3>
                            <p>Degrees accredited and recognized worldwide by top organizations and universities.</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon">🚀</div>
                            <h3>Innovative Curriculum</h3>
                            <p>Stay ahead with courses designed around the latest industry trends and technologies.</p>
                        </div>
                        <div className="feature-card">
                            <div className="icon">🌍</div>
                            <h3>International Exposure</h3>
                            <p>Opportunities to study abroad and network with professionals from around the globe.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats/CTA Section */}
            <section className="cta-section">
                <div className="container cta-content">
                    <h2>Ready to Start Your Journey?</h2>
                    <p>Take the first step towards a brilliant career in business and management.</p>
                    <Link to="/contact" className="btn btn-light">Get in Touch</Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
