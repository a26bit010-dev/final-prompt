
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
    scroll-behavior: smooth;
}

:root {
    --bg: #080d1b;
    --card: #111b31;
    --text: white;
    --muted: #aab4c8;
    --accent: #00e5ff;
}

body {
    font-family: Arial, sans-serif;
    background: var(--bg);
    color: var(--text);
    transition: 0.3s;
}

body.light {
    --bg: #f2f5ff;
    --card: white;
    --text: #172039;
    --muted: #59647b;
    --accent: #6655df;
}

header {
    background: var(--card);
    position: sticky;
    top: 0;
    z-index: 100;
}

.navbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 18px 7%;
}

.logo {
    font-size: 28px;
}

.logo span, .section-title span {
    color: var(--accent);
}

.nav-links {
    display: flex;
    list-style: none;
    gap: 25px;
}

.nav-links a {
    color: var(--text);
    text-decoration: none;
    font-size: 14px;
    transition: 0.3s;
}

.nav-links a:hover {
    color: var(--accent);
}

.menu-btn, .theme-btn {
    background: none;
    border: none;
    color: var(--text);
    font-size: 23px;
    cursor: pointer;
}

.menu-btn {
    display: none;
}

.hero {
    min-height: 90vh;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 70px 8%;
    gap: 40px;
}

.hero-content {
    max-width: 550px;
}

.welcome {
    color: var(--accent);
    letter-spacing: 2px;
    margin-bottom: 20px;
}

.hero h1 {
    font-size: clamp(38px, 6vw, 60px);
    margin-bottom: 15px;
}

.hero h1 span, .hero h2 span {
    color: var(--accent);
}

.hero h2 {
    margin-bottom: 20px;
}

.hero-content p {
    color: var(--muted);
    line-height: 1.8;
}

.hero-image img {
    width: 280px;
    height: 280px;
    object-fit: cover;
    border-radius: 50%;
    border: 5px solid var(--accent);
    animation: float 3s ease-in-out infinite;
}

@keyframes float {
    50% { transform: translateY(-15px); }
}

.buttons {
    display: flex;
    gap: 15px;
    margin-top: 25px;
    flex-wrap: wrap;
}

.btn {
    display: inline-block;
    background: var(--accent);
    color: #07101b;
    padding: 12px 22px;
    border: 2px solid var(--accent);
    border-radius: 7px;
    text-decoration: none;
    cursor: pointer;
    font-weight: bold;
    transition: 0.3s;
}

.btn:hover {
    transform: translateY(-5px);
    box-shadow: 0 0 20px #00e5ff66;
}

.btn.outline {
    background: transparent;
    color: var(--accent);
}

.section {
    padding: 85px 8%;
}

.section-title {
    font-size: 36px;
    text-align: center;
    margin-bottom: 50px;
}

.about-content {
    display: flex;
    align-items: center;
    gap: 40px;
    max-width: 950px;
    margin: auto;
}

.about-content img {
    width: 240px;
    height: 270px;
    object-fit: cover;
    border-radius: 15px;
}

.about-content h3 {
    margin: 15px 0;
}

.about-content p {
    color: var(--muted);
    line-height: 1.8;
}

.skills-container {
    max-width: 750px;
    margin: auto;
}

.skill {
    margin-bottom: 28px;
}

.skill h3 {
    display: flex;
    justify-content: space-between;
    font-size: 16px;
    margin-bottom: 10px;
}

.skill span {
    color: var(--accent);
}

.progress {
    height: 10px;
    background: var(--card);
    border-radius: 20px;
    overflow: hidden;
}

.progress div {
    width: var(--width);
    height: 100%;
    background: linear-gradient(90deg, #7b61ff, var(--accent));
    border-radius: 20px;
    animation: grow 1.5s ease;
}

@keyframes grow {
    from { width: 0; }
}

.education-container, .projects-container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
    max-width: 1100px;
    margin: auto;
}

.education-card, .project-card {
    background: var(--card);
    padding: 25px;
    border: 1px solid #64748b33;
    border-radius: 12px;
    transition: 0.3s;
}

.education-card:hover, .project-card:hover {
    transform: translateY(-10px);
    border-color: var(--accent);
}

.education-card h3, .project-card h3 {
    color: var(--accent);
    margin-bottom: 15px;
}

.education-card p, .project-card p {
    color: var(--muted);
    line-height: 1.7;
    margin-bottom: 10px;
}

.project-card .technology {
    color: var(--accent);
    font-size: 13px;
    margin: 18px 0;
}

.project-card .btn {
    margin-top: 5px;
}

.contact-container {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 40px;
    max-width: 900px;
    margin: auto;
}

.contact-info p {
    color: var(--muted);
    margin-top: 20px;
}

form {
    background: var(--card);
    padding: 25px;
    border-radius: 12px;
}

form input, form textarea {
    width: 100%;
    padding: 13px;
    margin-bottom: 15px;
    border: 1px solid #64748b55;
    background: var(--bg);
    color: var(--text);
    border-radius: 7px;
    outline: none;
}

form input:focus, form textarea:focus {
    border-color: var(--accent);
}

form textarea {
    height: 120px;
    resize: vertical;
}

form small {
    display: block;
    color: var(--muted);
    margin-top: 12px;
}

#formMessage {
    margin-top: 12px;
    color: var(--accent);
}

footer {
    background: var(--card);
    padding: 25px;
    text-align: center;
    color: var(--muted);
}

footer a {
    display: inline-block;
    margin-top: 12px;
    color: var(--accent);
    text-decoration: none;
}

@media (max-width: 900px) {
    .education-container, .projects-container {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 700px) {
    .menu-btn {
        display: block;
    }

    .nav-links {
        display: none;
        position: absolute;
        top: 65px;
        left: 0;
        width: 100%;
        background: var(--card);
        flex-direction: column;
        padding: 25px;
    }

    .nav-links.show {
        display: flex;
    }

    .hero {
        flex-direction: column-reverse;
        text-align: center;
    }

    .hero-image img {
        width: 210px;
        height: 210px;
    }

    .buttons {
        justify-content: center;
    }

    .about-content {
        flex-direction: column;
        text-align: center;
    }

    .education-container, .projects-container,
    .contact-container {
        grid-template-columns: 1fr;
    }

    .section-title {
        font-size: 30px;
    }
}

@media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
        animation-duration: 0.01ms !important;
        scroll-behavior: auto !important;
        transition-duration: 0.01ms !important;
    }
}
