// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
	navToggle.addEventListener('click', () => {
		const expanded = navToggle.getAttribute('aria-expanded') === 'true';
		navToggle.setAttribute('aria-expanded', String(!expanded));
		navLinks.classList.toggle('show');
	});

	navLinks.addEventListener('click', (e) => {
		if (e.target instanceof HTMLAnchorElement) {
			navLinks.classList.remove('show');
			navToggle.setAttribute('aria-expanded', 'false');
		}
	});
}

// Smooth scroll
document.addEventListener('click', (e) => {
	const target = e.target;
	if (!(target instanceof Element)) return;
	if (target.matches('a[href^="#"]')) {
		e.preventDefault();
		const id = target.getAttribute('href');
		if (!id) return;
		const el = document.querySelector(id);
		if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
	}
});

// Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear().toString();

// Contact form handling (demo only)
const form = document.getElementById('contactForm');
if (form instanceof HTMLFormElement) {
	const statusEl = form.querySelector('.form-status');
	form.addEventListener('submit', async (e) => {
		e.preventDefault();
		const formData = new FormData(form);
		const name = String(formData.get('name') || '').trim();
		const email = String(formData.get('email') || '').trim();
		const message = String(formData.get('message') || '').trim();
		if (!name || !email || !message) {
			if (statusEl) statusEl.textContent = 'Please fill out all fields.';
			return;
		}
		if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
			if (statusEl) statusEl.textContent = 'Please enter a valid email address.';
			return;
		}
		if (statusEl) statusEl.textContent = 'Sending…';
		await new Promise(r => setTimeout(r, 800));
		if (statusEl) statusEl.textContent = 'Thanks! We will get back to you shortly.';
		form.reset();
	});
}

// Theme toggle with persistence
const themeButton = document.querySelector('.theme-toggle');
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'light') root.classList.add('light');
if (themeButton) {
	themeButton.addEventListener('click', () => {
		const isLight = root.classList.toggle('light');
		localStorage.setItem('theme', isLight ? 'light' : 'dark');
		const icon = themeButton.querySelector('i');
		if (icon) icon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
	});
}

// Reveal on scroll
const revealItems = document.querySelectorAll('[data-reveal]');
if (revealItems.length) {
	const io = new IntersectionObserver((entries) => {
		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				entry.target.classList.add('is-visible');
				io.unobserve(entry.target);
			}
		});
	}, { threshold: 0.12 });

	revealItems.forEach((el) => io.observe(el));
}

// Parallax hero image
const heroImage = document.querySelector('.hero-image');
if (heroImage) {
	let latestScrollY = window.scrollY;
	let ticking = false;
	function update() {
		const offset = Math.min(40, latestScrollY * 0.06);
		heroImage.style.transform = `translate3d(0, ${offset}px, 0)`;
		ticking = false;
	}
	window.addEventListener('scroll', () => {
		latestScrollY = window.scrollY;
		if (!ticking) {
			window.requestAnimationFrame(update);
			ticking = true;
		}
	});
}

