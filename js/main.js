/* r0x5r portfolio — 2026 edition · vanilla JS */

(function () {
	'use strict';

	// Mark JS as active — CSS uses this to enable reveal animations.
	// Without JS every section stays fully visible (fail-safe).
	document.documentElement.classList.add('js');

	// Footer year
	var yearEl = document.getElementById('year');
	if (yearEl) yearEl.textContent = new Date().getFullYear();

	// Header state + scroll progress
	var header = document.getElementById('siteHeader');
	var progress = document.getElementById('scrollProgress');

	function onScroll() {
		var y = window.scrollY || window.pageYOffset;
		if (header) header.classList.toggle('scrolled', y > 30);
		if (progress) {
			var max = document.documentElement.scrollHeight - window.innerHeight;
			progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
		}
	}
	window.addEventListener('scroll', onScroll, { passive: true });
	onScroll();

	// Mobile menu
	var toggle = document.getElementById('menuToggle');
	var nav = document.getElementById('siteNav');
	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			var open = nav.classList.toggle('open');
			toggle.setAttribute('aria-expanded', String(open));
		});
		nav.querySelectorAll('a').forEach(function (link) {
			link.addEventListener('click', function () {
				nav.classList.remove('open');
				toggle.setAttribute('aria-expanded', 'false');
			});
		});
	}

	// Scroll reveal — purely decorative. Content is never hidden by JS;
	// the observer only adds a one-time subtle animation class.
	if ('IntersectionObserver' in window) {
		var reveals = document.querySelectorAll('.reveal');
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('in-view');
					io.unobserve(entry.target);
				}
			});
		}, { threshold: 0.05 });

		reveals.forEach(function (el) { io.observe(el); });
	}

	// Animated stat counters
	var counted = false;
	var stats = document.querySelectorAll('.stat strong[data-count]');

	function runCounters() {
		if (counted) return;
		counted = true;
		stats.forEach(function (el) {
			var target = parseInt(el.getAttribute('data-count'), 10);
			var start = performance.now();
			var duration = 1100;
			function frame(now) {
				var t = Math.min((now - start) / duration, 1);
				var eased = 1 - Math.pow(1 - t, 3);
				el.textContent = Math.round(target * eased);
				if (t < 1) requestAnimationFrame(frame);
			}
			requestAnimationFrame(frame);
		});
	}

	var hero = document.getElementById('home');
	if (hero && 'IntersectionObserver' in window) {
		var heroObserver = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) { runCounters(); heroObserver.disconnect(); }
			});
		}, { threshold: 0.35 });
		heroObserver.observe(hero);
	} else {
		runCounters();
	}

	// Active nav highlight on scroll
	var sections = document.querySelectorAll('section[id]');
	var links = document.querySelectorAll('.site-nav a');

	function setActive() {
		var pos = window.scrollY + 140;
		var current = '';
		sections.forEach(function (s) {
			if (s.offsetTop <= pos) current = s.id;
		});
		links.forEach(function (a) {
			a.classList.toggle('active', a.getAttribute('href') === '#' + current);
		});
	}
	window.addEventListener('scroll', setActive, { passive: true });
	setActive();
})();
