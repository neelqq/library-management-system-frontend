import React, { useEffect, useState } from 'react';

const Home = () => {
    const [userCount, setUserCount] = useState(0);
    const [bookCount, setBookCount] = useState(0);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchCounts = async () => {
            try {
                const userRes = await fetch('http://localhost:8080/user');
                const users = await userRes.json();
                setUserCount(Array.isArray(users) ? users.length : 0);

                const bookRes = await fetch('http://localhost:8080/books');
                const books = await bookRes.json();
                setBookCount(Array.isArray(books) ? books.length : 0);
            } catch (err) {
                setUserCount(0);
                setBookCount(0);
            } finally {
                setLoading(false);
            }
        };
        fetchCounts();
    }, []);

    return (
        <div className="home-container">
            {/* Hero Section */}
            <div className="hero-section">
                <div className="hero-content">
                    <h1 className="hero-title">Welcome to PCS Global Library</h1>
                    <p className="hero-subtitle">
                        Your gateway to knowledge and digital excellence
                    </p>
                    <div className="hero-description">
                        <p>
                            PCS Global Library Management System is a comprehensive digital solution 
                            designed to revolutionize how educational institutions manage their literary resources. 
                            Our platform combines cutting-edge technology with intuitive design to create 
                            an seamless experience for librarians, students, and faculty members.
                        </p>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="stats-section">
                <div className="stat-card users-card">
                    <div className="stat-icon">👥</div>
                    <h2>Active Users</h2>
                    <p className="stat-number">{loading ? 'Loading...' : userCount.toLocaleString()}</p>
                    <span className="stat-label">Registered Members</span>
                </div>
                <div className="stat-card books-card">
                    <div className="stat-icon">📚</div>
                    <h2>Total Books</h2>
                    <p className="stat-number">{loading ? 'Loading...' : bookCount.toLocaleString()}</p>
                    <span className="stat-label">Available Resources</span>
                </div>
            </div>

            {/* Features Section */}
            <div className="features-section">
                <h2 className="section-title">Why Choose PCS Global Library?</h2>
                <div className="features-grid">
                    <div className="feature-card">
                        <div className="feature-icon">🚀</div>
                        <h3>Lightning Fast</h3>
                        <p>Experience rapid book searches, instant checkouts, and real-time availability updates.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">🔒</div>
                        <h3>Secure & Reliable</h3>
                        <p>Advanced security protocols ensure your data is protected with enterprise-grade encryption.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📱</div>
                        <h3>Multi-Platform</h3>
                        <p>Access your library from anywhere - desktop, tablet, or mobile device with seamless sync.</p>
                    </div>
                    <div className="feature-card">
                        <div className="feature-icon">📊</div>
                        <h3>Smart Analytics</h3>
                        <p>Comprehensive reporting and insights to optimize library operations and user engagement.</p>
                    </div>
                </div>
            </div>

            {/* Mission Section */}
            <div className="mission-section">
                <div className="mission-content">
                    <h2>Our Mission</h2>
                    <p>
                        At PCS Global Library, we believe that access to knowledge should be effortless and inspiring. 
                        Our mission is to empower educational institutions with state-of-the-art library management 
                        tools that foster learning, research, and intellectual growth in the digital age.
                    </p>
                    <div className="mission-stats">
                        <div className="mission-stat">
                            <span className="mission-number">99.9%</span>
                            <span className="mission-text">Uptime</span>
                        </div>
                        <div className="mission-stat">
                            <span className="mission-number">24/7</span>
                            <span className="mission-text">Support</span>
                        </div>
                        <div className="mission-stat">
                            <span className="mission-number">50+</span>
                            <span className="mission-text">Institutions</span>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .home-container {
                    background: linear-gradient(135deg, #0f0f23, #1a1a2e);
                    min-height: 100vh;
                    color: #ffffff;
                    font-family: 'Inter', 'Segoe UI', system-ui, sans-serif;
                    overflow-x: hidden;
                }

                .hero-section {
                    padding: 4rem 2rem;
                    text-align: center;
                    position: relative;
                    background: 
                        radial-gradient(circle at 30% 20%, rgba(0, 212, 255, 0.1) 0%, transparent 50%),
                        radial-gradient(circle at 70% 80%, rgba(124, 58, 237, 0.1) 0%, transparent 50%);
                }

                .hero-content {
                    max-width: 800px;
                    margin: 0 auto;
                    animation: fadeInUp 1s cubic-bezier(0.23, 1, 0.32, 1);
                }

                .hero-title {
                    font-size: 3.5rem;
                    font-weight: 800;
                    margin: 0 0 1rem;
                    background: linear-gradient(135deg, #00d4ff, #7c3aed);
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                    line-height: 1.2;
                    animation: glow 3s ease-in-out infinite alternate;
                }

                .hero-subtitle {
                    font-size: 1.5rem;
                    color: #b8bcc8;
                    margin: 0 0 2rem;
                    font-weight: 300;
                    letter-spacing: 0.5px;
                }

                .hero-description p {
                    font-size: 1.1rem;
                    line-height: 1.7;
                    color: #9ca3af;
                    max-width: 600px;
                    margin: 0 auto;
                }

                .stats-section {
                    display: flex;
                    justify-content: center;
                    gap: 3rem;
                    padding: 2rem;
                    margin: 2rem 0;
                    flex-wrap: wrap;
                }

                .stat-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
                    backdrop-filter: blur(20px);
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    padding: 2.5rem 2rem;
                    border-radius: 20px;
                    min-width: 250px;
                    text-align: center;
                    box-shadow: 
                        0 20px 40px rgba(0, 0, 0, 0.3),
                        inset 0 1px 0 rgba(255, 255, 255, 0.1);
                    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
                    position: relative;
                    overflow: hidden;
                    animation: slideInUp 0.8s cubic-bezier(0.23, 1, 0.32, 1);
                }

                .stat-card:hover {
                    transform: translateY(-10px) scale(1.02);
                    box-shadow: 
                        0 30px 60px rgba(0, 0, 0, 0.4),
                        0 0 40px rgba(0, 212, 255, 0.3);
                }

                .users-card:hover {
                    box-shadow: 
                        0 30px 60px rgba(0, 0, 0, 0.4),
                        0 0 40px rgba(0, 212, 255, 0.3);
                }

                .books-card:hover {
                    box-shadow: 
                        0 30px 60px rgba(0, 0, 0, 0.4),
                        0 0 40px rgba(124, 58, 237, 0.3);
                }

                .stat-icon {
                    font-size: 3rem;
                    margin-bottom: 1rem;
                    filter: drop-shadow(0 0 10px rgba(0, 212, 255, 0.5));
                }

                .stat-card h2 {
                    font-size: 1.5rem;
                    margin: 0 0 1rem;
                    font-weight: 600;
                    color: #ffffff;
                }

                .stat-number {
                    font-size: 3rem;
                    font-weight: 800;
                    margin: 0 0 0.5rem;
                    background: linear-gradient(135deg, #00d4ff, #7c3aed);
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                    line-height: 1;
                }

                .stat-label {
                    color: #9ca3af;
                    font-size: 0.95rem;
                    font-weight: 500;
                }

                .features-section {
                    padding: 4rem 2rem;
                    max-width: 1200px;
                    margin: 0 auto;
                }

                .section-title {
                    text-align: center;
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin: 0 0 3rem;
                    background: linear-gradient(135deg, #00d4ff, #7c3aed);
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                }

                .features-grid {
                    display: grid;
                    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
                    gap: 2rem;
                    margin-top: 2rem;
                }

                .feature-card {
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.05), rgba(255, 255, 255, 0.02));
                    backdrop-filter: blur(15px);
                    border: 1px solid rgba(255, 255, 255, 0.08);
                    padding: 2rem;
                    border-radius: 16px;
                    text-align: center;
                    transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
                    position: relative;
                    overflow: hidden;
                }

                .feature-card:hover {
                    transform: translateY(-8px);
                    border-color: rgba(0, 212, 255, 0.3);
                    box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3), 0 0 30px rgba(0, 212, 255, 0.2);
                }

                .feature-icon {
                    font-size: 3rem;
                    margin-bottom: 1.5rem;
                    filter: drop-shadow(0 0 15px rgba(0, 212, 255, 0.6));
                }

                .feature-card h3 {
                    font-size: 1.4rem;
                    font-weight: 600;
                    margin: 0 0 1rem;
                    color: #ffffff;
                }

                .feature-card p {
                    color: #9ca3af;
                    line-height: 1.6;
                    margin: 0;
                }

                .mission-section {
                    background: linear-gradient(135deg, rgba(0, 212, 255, 0.05), rgba(124, 58, 237, 0.05));
                    padding: 4rem 2rem;
                    margin: 2rem 0 0;
                    border-top: 1px solid rgba(255, 255, 255, 0.1);
                }

                .mission-content {
                    max-width: 800px;
                    margin: 0 auto;
                    text-align: center;
                }

                .mission-content h2 {
                    font-size: 2.5rem;
                    font-weight: 700;
                    margin: 0 0 2rem;
                    background: linear-gradient(135deg, #00d4ff, #7c3aed);
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                }

                .mission-content p {
                    font-size: 1.2rem;
                    line-height: 1.8;
                    color: #b8bcc8;
                    margin: 0 0 3rem;
                }

                .mission-stats {
                    display: flex;
                    justify-content: center;
                    gap: 3rem;
                    flex-wrap: wrap;
                }

                .mission-stat {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    padding: 1.5rem;
                    background: linear-gradient(135deg, rgba(255, 255, 255, 0.08), rgba(255, 255, 255, 0.02));
                    backdrop-filter: blur(10px);
                    border-radius: 12px;
                    border: 1px solid rgba(255, 255, 255, 0.1);
                    min-width: 120px;
                    transition: all 0.3s ease;
                }

                .mission-stat:hover {
                    transform: translateY(-5px);
                    box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
                }

                .mission-number {
                    font-size: 2.5rem;
                    font-weight: 800;
                    background: linear-gradient(135deg, #00d4ff, #7c3aed);
                    background-clip: text;
                    -webkit-background-clip: text;
                    color: transparent;
                    margin-bottom: 0.5rem;
                }

                .mission-text {
                    color: #9ca3af;
                    font-size: 0.95rem;
                    font-weight: 500;
                }

                /* Animations */
                @keyframes fadeInUp {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes slideInUp {
                    from {
                        opacity: 0;
                        transform: translateY(40px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }

                @keyframes glow {
                    0%, 100% {
                        filter: drop-shadow(0 0 5px rgba(0, 212, 255, 0.3));
                    }
                    50% {
                        filter: drop-shadow(0 0 20px rgba(0, 212, 255, 0.6)) drop-shadow(0 0 30px rgba(124, 58, 237, 0.4));
                    }
                }

                /* Loading animation */
                @keyframes pulse {
                    0%, 100% { opacity: 1; }
                    50% { opacity: 0.6; }
                }

                .stat-number {
                    animation: ${loading ? 'pulse 1.5s ease-in-out infinite' : 'none'};
                }

                /* Responsive Design */
                @media (max-width: 768px) {
                    .hero-title {
                        font-size: 2.5rem;
                    }
                    
                    .hero-subtitle {
                        font-size: 1.2rem;
                    }
                    
                    .stats-section {
                        gap: 1.5rem;
                        padding: 1rem;
                    }
                    
                    .stat-card {
                        min-width: 200px;
                        padding: 2rem 1.5rem;
                    }
                    
                    .features-grid {
                        grid-template-columns: 1fr;
                        gap: 1.5rem;
                    }
                    
                    .mission-stats {
                        gap: 1.5rem;
                    }
                    
                    .section-title {
                        font-size: 2rem;
                    }
                }

                @media (max-width: 480px) {
                    .hero-title {
                        font-size: 2rem;
                    }
                    
                    .stats-section {
                        flex-direction: column;
                        align-items: center;
                    }
                    
                    .mission-stats {
                        flex-direction: column;
                        align-items: center;
                    }
                }
            `}</style>
        </div>
    );
};

export default Home;