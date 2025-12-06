# Gemini Example HTML

## Description

Here is what Gemini created for me. 

## HTML

<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Kayla Kamm Studio | Costume & Set Design</title>
    <style>
        /* --- IMPORTS --- */
        @import url('https://fonts.googleapis.com/css2?family=Lato:wght@300;400&family=Playfair+Display:ital,wght@0,400;0,600;1,400&display=swap');

        /* --- VARIABLES --- */
        :root {
            --bg-color: #F5F2EA; /* Cream/Paper */
            --text-color: #2C2C2C; /* Soft Charcoal */
            --accent-color: #7D6B58; /* Muted Bronze/Earth */
            --dark-accent: #2C3E30; /* Deep Victorian Green */
            --white: #FFFFFF;
        }

        /* --- RESET & BASE --- */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }

        body {
            font-family: 'Lato', sans-serif;
            background-color: var(--bg-color);
            color: var(--text-color);
            line-height: 1.6;
            overflow-x: hidden;
        }

        h1, h2, h3, h4 {
            font-family: 'Playfair Display', serif;
            font-weight: 400;
        }

        a {
            text-decoration: none;
            color: inherit;
            transition: opacity 0.3s ease;
        }

        a:hover {
            opacity: 0.7;
        }

        img {
            max-width: 100%;
            display: block;
            object-fit: cover;
        }

        /* --- NAVIGATION --- */
        nav {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 2rem 5%;
            position: fixed;
            width: 100%;
            top: 0;
            background-color: rgba(245, 242, 234, 0.95);
            z-index: 1000;
            border-bottom: 1px solid rgba(0,0,0,0.05);
        }

        .logo {
            font-size: 1.5rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
            color: var(--dark-accent);
        }

        .nav-links {
            list-style: none;
            display: flex;
            gap: 2rem;
        }

        .nav-links li a {
            font-size: 0.9rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--text-color);
        }

        /* --- HERO SECTION --- */
        .hero {
            height: 100vh;
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            text-align: center;
            padding: 0 2rem;
            background: linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url('https://images.unsplash.com/photo-1542204165-65bf26472b9b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1950&q=80');
            background-size: cover;
            background-position: center;
            background-attachment: fixed; /* Parallax effect */
            color: var(--white);
        }

        .hero h1 {
            font-size: 4rem;
            margin-bottom: 1rem;
            font-style: italic;
            text-shadow: 0 2px 4px rgba(0,0,0,0.2);
        }

        .hero p {
            font-size: 1.2rem;
            max-width: 600px;
            font-weight: 300;
            letter-spacing: 0.05em;
            text-shadow: 0 1px 2px rgba(0,0,0,0.2);
        }

        .scroll-indicator {
            position: absolute;
            bottom: 2rem;
            animation: bounce 2s infinite;
            font-size: 2rem;
        }

        /* --- ABOUT / PHILOSOPHY --- */
        .philosophy {
            padding: 8rem 10%;
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 4rem;
            align-items: center;
        }

        .philosophy-text h2 {
            font-size: 2.5rem;
            margin-bottom: 2rem;
            color: var(--dark-accent);
        }

        .philosophy-text p {
            margin-bottom: 1.5rem;
            color: #555;
            font-size: 1.05rem;
        }

        .philosophy-img {
            height: 500px;
            background-color: #ddd;
            position: relative;
            box-shadow: 10px 10px 0px var(--accent-color);
        }
        
        .philosophy-img img {
            width: 100%;
            height: 100%;
        }

        .values-grid {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            gap: 2rem;
            margin-top: 2rem;
        }

        .value-item h4 {
            font-size: 1.1rem;
            margin-bottom: 0.5rem;
            color: var(--accent-color);
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }

        .value-item p {
            font-size: 0.9rem;
        }

        /* --- PORTFOLIO --- */
        .projects {
            padding: 6rem 5%;
            background-color: var(--white);
        }

        .section-header {
            text-align: center;
            margin-bottom: 4rem;
        }

        .section-header h2 {
            font-size: 3rem;
            color: var(--dark-accent);
        }

        .section-header p {
            margin-top: 1rem;
            font-style: italic;
            color: var(--accent-color);
        }

        .gallery {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
            gap: 2rem;
        }

        .project-card {
            position: relative;
            cursor: pointer;
            overflow: hidden;
        }

        .project-image {
            height: 450px;
            background-color: #eee;
            transition: transform 0.5s ease;
        }

        .project-image img {
            width: 100%;
            height: 100%;
            filter: grayscale(20%);
            transition: filter 0.5s ease;
        }

        .project-card:hover .project-image {
            transform: scale(1.02);
        }

        .project-card:hover .project-image img {
            filter: grayscale(0%);
        }

        .project-info {
            padding: 1.5rem 0;
        }

        .project-info h3 {
            font-size: 1.5rem;
            margin-bottom: 0.5rem;
        }

        .project-info span {
            font-size: 0.85rem;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            color: var(--accent-color);
        }

        /* --- CONTACT --- */
        .contact {
            padding: 6rem 5%;
            background-color: var(--dark-accent);
            color: var(--bg-color);
            display: flex;
            justify-content: center;
        }

        .contact-container {
            width: 100%;
            max-width: 600px;
            text-align: center;
        }

        .contact h2 {
            font-size: 3rem;
            margin-bottom: 1rem;
        }

        .contact p {
            margin-bottom: 3rem;
            opacity: 0.8;
        }

        form {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            text-align: left;
        }

        .form-group label {
            display: block;
            margin-bottom: 0.5rem;
            font-size: 0.8rem;
            letter-spacing: 0.1em;
            text-transform: uppercase;
        }

        input, textarea {
            width: 100%;
            padding: 1rem;
            background: transparent;
            border: 1px solid rgba(255,255,255,0.2);
            color: var(--bg-color);
            font-family: 'Lato', sans-serif;
        }

        input:focus, textarea:focus {
            outline: none;
            border-color: var(--accent-color);
            background: rgba(255,255,255,0.05);
        }

        button {
            padding: 1rem 3rem;
            background-color: var(--bg-color);
            color: var(--dark-accent);
            border: none;
            text-transform: uppercase;
            letter-spacing: 0.2em;
            cursor: pointer;
            transition: all 0.3s ease;
            margin-top: 1rem;
            align-self: center;
        }

        button:hover {
            background-color: var(--accent-color);
            color: var(--white);
        }

        /* --- FOOTER --- */
        footer {
            padding: 3rem 5%;
            text-align: center;
            border-top: 1px solid rgba(0,0,0,0.1);
            font-size: 0.8rem;
            color: #777;
        }

        /* --- RESPONSIVE --- */
        @media (max-width: 768px) {
            .hero h1 { font-size: 2.5rem; }
            .philosophy { grid-template-columns: 1fr; gap: 2rem; padding: 4rem 5%; }
            .values-grid { grid-template-columns: 1fr; }
            .nav-links { display: none; } /* Simplified for demo */
        }

        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {transform: translateY(0);}
            40% {transform: translateY(-10px);}
            60% {transform: translateY(-5px);}
        }
    </style>
</head>
<body>

    <nav>
        <div class="logo">Kayla Kamm Studio</div>
        <ul class="nav-links">
            <li><a href="#about">Philosophy</a></li>
            <li><a href="#projects">Selected Works</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
    </nav>

    <header class="hero">
        <h1>History. Psychology. Form.</h1>
        <p>Period costume and set design rooted in character truth and sustainable sourcing.</p>
        <div class="scroll-indicator">
            <span>&#8595;</span>
        </div>
    </header>

    <section id="about" class="philosophy">
        <div class="philosophy-img">
            <img src="https://images.unsplash.com/photo-1551049215-24b843d76676?ixlib=rb-1.2.1&auto=format&fit=crop&w=934&q=80" alt="Design sketch process">
        </div>
        <div class="philosophy-text">
            <h2>The Philosophy</h2>
            <p>At Kayla Kamm Studio, we believe that design is not merely decoration—it is the physical manifestation of a character's psychology. Every seam, every prop, and every texture tells a story of who these people are and the time they inhabit.</p>
            <p>Our approach combines rigorous historical research with a modern ethical standard. We prioritize circular sourcing, utilizing vintage materials, deadstock fabrics, and repurposed architectural salvage to create worlds that are as responsible as they are immersive.</p>
            
            <div class="values-grid">
                <div class="value-item">
                    <h4>Narrative</h4>
                    <p>Psychology-first design that serves the script.</p>
                </div>
                <div class="value-item">
                    <h4>History</h4>
                    <p>Period-accurate details with artistic intent.</p>
                </div>
                <div class="value-item">
                    <h4>Ethics</h4>
                    <p>Low-waste fabrication and ethical sourcing.</p>
                </div>
            </div>
        </div>
    </section>

    <section id="projects" class="projects">
        <div class="section-header">
            <h2>Selected Works</h2>
            <p>A curation of stage and screen projects</p>
        </div>

        <div class="gallery">
            <div class="project-card">
                <div class="project-image">
                    <img src="https://images.unsplash.com/photo-1543857778-c4a1a3e0b2eb?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Victorian Era Costume">
                </div>
                <div class="project-info">
                    <h3>The Gilded Cage</h3>
                    <span>Costume Design • 1890s</span>
                </div>
            </div>

            <div class="project-card">
                <div class="project-image">
                    <img src="https://images.unsplash.com/photo-1513106580091-1d82408b8cd8?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Set Design Sketch">
                </div>
                <div class="project-info">
                    <h3>Waiting for Godot</h3>
                    <span>Set Design • Minimalist/Surreal</span>
                </div>
            </div>

            <div class="project-card">
                <div class="project-image">
                    <img src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-1.2.1&auto=format&fit=crop&w=1000&q=80" alt="Vintage Fabric Texture">
                </div>
                <div class="project-info">
                    <h3>Rags & Riches</h3>
                    <span>Sourcing & Fabrication • 1920s</span>
                </div>
            </div>
        </div>
    </section>

    <section id="contact" class="contact">
        <div class="contact-container">
            <h2>Inquire</h2>
            <p>Currently accepting commissions for 2025/2026 seasons.</p>
            
            <form>
                <div class="form-group">
                    <label for="name">Name</label>
                    <input type="text" id="name" name="name" required>
                </div>
                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" required>
                </div>
                <div class="form-group">
                    <label for="message">Project Details</label>
                    <textarea id="message" name="message" rows="5" required></textarea>
                </div>
                <button type="submit">Send Message</button>
            </form>
        </div>
    </section>

    <footer>
        <p>&copy; 2025 Kayla Kamm Studio. All rights reserved.</p>
        <p style="margin-top:0.5rem; font-size:0.7rem;">Sustainably designed in San Diego.</p>
    </footer>

    <script>
        // Simple Smooth Scroll for Navigation
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                document.querySelector(this.getAttribute('href')).scrollIntoView({
                    behavior: 'smooth'
                });
            });
        });
    </script>
</body>
</html>