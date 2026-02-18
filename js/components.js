const COMPONENTS = {
    navbar: (schoolType) => {
        const isBVK = schoolType === 'bvk';
        const homeLink = isBVK ? 'bvk-home.html' : 'kids-home.html';
        const brandName = isBVK ? 'Bharathi Vidhya Khendhra' : 'Bharathi Kids Kshethralya';
        const themeClass = isBVK ? 'nav-bvk' : 'nav-kids';

        return `
        <nav class="navbar ${themeClass}">
            <div class="nav-container">
                <a href="${homeLink}" class="nav-logo">
                    <img src="assets/school${isBVK ? '1' : '2'}_logo.png" alt="Logo">
                    <span class="nav-brand">${brandName}</span>
                </a>
                <button class="menu-toggle" aria-label="Toggle Menu">
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
                <ul class="nav-links">
                    <li><a href="${homeLink}">Home</a></li>
                    <li><a href="#about">About Us</a></li>
                    <li><a href="#academics">Academics</a></li>
                    <li><a href="#admissions">Admissions</a></li>
                    <li><a href="#contact">Contact</a></li>
                    <li class="nav-cta"><a href="index.html">Switch School</a></li>
                </ul>
            </div>
        </nav>
        `;
    },

    footer: (schoolType) => {
        const isBVK = schoolType === 'bvk';
        const themeClass = isBVK ? 'footer-bvk' : 'footer-kids';

        return `
        <footer class="${themeClass}">
            <div class="footer-content">
                <div class="footer-col">
                    <h3>Contact Us</h3>
                    <p>123 School Street, Education City</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Email: info@bharathischools.com</p>
                </div>
                <div class="footer-col">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#about">About</a></li>
                        <li><a href="#admissions">Admissions</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div class="footer-col">
                    <h3>Follow Us</h3>
                    <div class="social-icons">
                        <a href="#">FB</a>
                        <a href="#">IG</a>
                        <a href="#">YT</a>
                    </div>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2024 Bharathi Group of Institutions. All Rights Reserved.</p>
            </div>
        </footer>
        `;
    }
};

function injectComponents(schoolType) {
    const navContainer = document.getElementById('navbar-root');
    const footerContainer = document.getElementById('footer-root');

    if (navContainer) navContainer.innerHTML = COMPONENTS.navbar(schoolType);
    if (footerContainer) footerContainer.innerHTML = COMPONENTS.footer(schoolType);

    // Mobile Menu Logic
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            menuToggle.classList.toggle('open');
        });
    }
}
