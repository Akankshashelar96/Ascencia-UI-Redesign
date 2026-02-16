import '../styles/About.css';

const About = () => {
    return (
        <div className="about-page">
            <div className="about-hero">
                <div className="container">
                    <h1>About Ascencia</h1>
                    <p>Excellence in Business Education since 2000</p>
                </div>
            </div>

            <div className="container about-content">
                <section className="about-section">
                    <div className="about-text">
                        <h2>Who We Are</h2>
                        <p>
                            Ascencia Business School is a premier institution dedicated to cultivating the next generation
                            of global business leaders. With a curriculum designed by industry experts and academic
                            pioneers, we bridge the gap between theoretical knowledge and practical application.
                        </p>
                        <p>
                            Our campuses provide a vibrant, multicultural environment where students from diverse
                            backgrounds come together to learn, innovate, and grow.
                        </p>
                    </div>
                    <div className="about-image-placeholder">
                        <span>Our Campus</span>
                    </div>
                </section>

                <section className="mission-vision">
                    <div className="mv-card">
                        <h3>Our Mission</h3>
                        <p>
                            To provide accessible, high-quality business education that empowers individuals to
                            achieve their professional goals and contribute meaningfully to society.
                        </p>
                    </div>
                    <div className="mv-card">
                        <h3>Our Vision</h3>
                        <p>
                            To be a globally recognized leader in business education, known for innovation,
                            inclusivity, and the success of our graduates.
                        </p>
                    </div>
                </section>

                <section className="values-section">
                    <h2>Our Core Values</h2>
                    <ul className="values-list">
                        <li><strong>Excellence:</strong> We strive for the highest standards in everything we do.</li>
                        <li><strong>Innovation:</strong> We embrace change and encourage creative thinking.</li>
                        <li><strong>Integrity:</strong> We conduct ourselves with honesty and ethical responsibility.</li>
                        <li><strong>Diversity:</strong> We celebrate different perspectives and cultures.</li>
                    </ul>
                </section>
            </div>
        </div>
    );
};

export default About;
