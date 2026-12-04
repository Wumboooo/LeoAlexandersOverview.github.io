// Space critters + easter eggs (sprites in sprites.js). Everything lives in #critters
// (pointer-events: none except the clickable characters), so it never blocks the page.
(function () {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.SPR) return;

	var layer = document.createElement('div');
	layer.id = 'critters';
	layer.setAttribute('aria-hidden', 'true');
	document.body.appendChild(layer);

	var rnd = function (a, b) { return a + Math.random() * (b - a); };
	var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
	var fine = matchMedia('(pointer: fine)').matches;

	// ---------- helpers ----------
	var toastEl = document.createElement('div');
	toastEl.id = 'cr-toast';
	document.body.appendChild(toastEl);
	var toastT;
	function toast(msg) {
		toastEl.textContent = msg;
		toastEl.classList.add('on');
		clearTimeout(toastT);
		toastT = setTimeout(function () { toastEl.classList.remove('on'); }, 3200);
	}

	function particle(icon, x, y, size) {
		var e = document.createElement('span');
		e.className = 'cr-emoji';
		e.innerHTML = SPR.icon(icon);
		e.style.left = x + 'px';
		e.style.top = y + 'px';
		e.style.width = size + 'rem';
		layer.appendChild(e);
		return e;
	}

	// burst of icons flying out of a point (Web Animations API, cleans itself up)
	function burst(x, y, list, n) {
		for (var i = 0; i < n; i++) {
			var e = particle(pick(list), x, y, rnd(1, 1.8));
			var a = rnd(0, Math.PI * 2), d = rnd(60, 220);
			e.animate([
				{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
				{ transform: 'translate(calc(-50% + ' + Math.cos(a) * d + 'px),calc(-50% + ' + (Math.sin(a) * d - 60) + 'px)) rotate(' + rnd(-200, 200) + 'deg)', opacity: 1, offset: .6 },
				{ transform: 'translate(calc(-50% + ' + Math.cos(a) * d * 1.1 + 'px),calc(-50% + ' + (Math.sin(a) * d + 160) + 'px))', opacity: 0 }
			], { duration: rnd(900, 1500), easing: 'ease-out' }).onfinish = e.remove.bind(e);
		}
	}

	// icons raining from the top of the viewport
	function rain(list, n) {
		for (var i = 0; i < n; i++) (function (i) {
			setTimeout(function () {
				var e = particle(pick(list), rnd(0, innerWidth), -50, rnd(1.4, 2.6));
				e.animate([
					{ transform: 'translateY(0) rotate(0)' },
					{ transform: 'translateY(' + (innerHeight + 90) + 'px) rotate(' + rnd(-360, 360) + 'deg)' }
				], { duration: rnd(2200, 4200), easing: 'cubic-bezier(.4,0,1,1)' }).onfinish = e.remove.bind(e);
			}, i * 70);
		})(i);
	}

	// ---------- 1. mini UFO that lazily follows the cursor ----------
	var mouse = { x: -1, y: -1 };
	addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
	if (fine) {
		var bf = document.createElement('div');
		bf.id = 'bfly';
		bf.className = 'cr-emoji';
		bf.innerHTML = '<span>' + SPR.s.ufo + '</span>';
		layer.appendChild(bf);
		var B = { x: innerWidth / 2, y: innerHeight / 2 };
		addEventListener('mousemove', function () { bf.classList.add('on'); }, { once: true });
		(function bloop(now) {
			if (mouse.x >= 0) {
				var wob = Math.sin(now / 350);
				B.x += (mouse.x + 28 - B.x) * .045;
				B.y += (mouse.y - 28 + wob * 14 - B.y) * .045;
				bf.style.transform = 'translate(' + B.x.toFixed(1) + 'px,' + B.y.toFixed(1) + 'px)';
			}
			requestAnimationFrame(bloop);
		})(0);
	}

	// ---------- 2. random clickable fly-bys ----------
	// r: sprite natively faces right (everything else faces left)
	var flyers = [
		{ s: SPR.s.ufo, w: 5.5, say: 'Take me to your recruiter.', fx: ['spark', 'star', 'ufo'] },
		{ s: SPR.s.rocket, w: 6, r: true, say: 'Shipped to prod!', fx: ['spark', 'star', 'rocket'] },
		{ s: SPR.s.alien, w: 3.2, say: 'I come in peace. Also for the job.', fx: ['spark', 'star', 'ufo'] },
		{ s: SPR.s.astro, w: 3.4, say: 'Houston, the portfolio has landed.', fx: ['star', 'spark', 'rocket'] },
		{ s: SPR.s.satellite, w: 5, say: 'Signal strength: excellent.', fx: ['spark', 'star'] }
	];
	function flyby() {
		if (document.hidden) return schedule();
		var f = pick(flyers), ltr = Math.random() < .5, y = rnd(12, 55);
		var flip = f.r ? !ltr : ltr, sx = flip ? -1 : 1;
		var el = document.createElement('span');
		el.className = 'cr-emoji cr-fly';
		el.innerHTML = f.s;
		el.style.top = y + 'vh';
		el.style.left = '0';
		el.style.width = f.w + 'rem';
		layer.appendChild(el);
		var from = ltr ? -140 : innerWidth + 140, to = ltr ? innerWidth + 140 : -140;
		var anim = el.animate([
			{ transform: 'translate(' + from + 'px,0) scaleX(' + sx + ')' },
			{ transform: 'translate(' + (from + to) / 2 + 'px,' + rnd(-60, 60) + 'px) scaleX(' + sx + ')', offset: .5 },
			{ transform: 'translate(' + to + 'px,0) scaleX(' + sx + ')' }
		], { duration: rnd(7000, 11000), easing: 'linear' });
		anim.onfinish = function () { el.remove(); };
		el.addEventListener('click', function () {
			var r = el.getBoundingClientRect();
			burst(r.left + r.width / 2, r.top + r.height / 2, f.fx, 12);
			toast(f.say);
			el.remove();
		});
		schedule();
	}
	function schedule() { setTimeout(flyby, rnd(18000, 40000)); }
	setTimeout(flyby, 6000);

	// ---------- 3. easter eggs ----------
	// a) click the hero photo 5 times
	var photo = document.querySelector('.banner .image img');
	if (photo) {
		var pc = 0, pt;
		photo.addEventListener('click', function (e) {
			clearTimeout(pt);
			pt = setTimeout(function () { pc = 0; }, 1500);
			if (++pc < 5) return;
			pc = 0;
			photo.classList.remove('cr-spin');
			void photo.offsetWidth;
			photo.classList.add('cr-spin');
			burst(e.clientX, e.clientY, ['conf', 'conf', 'conf', 'star', 'spark', 'heart'], 30);
			toast('You found me! Hi, I’m Leo.');
		});
	}

	// b) hidden words: just type them anywhere (not inside a form field)
	var secrets = {
		kasir: function () { toast('Kasir Pintar: payments settle exactly once.'); rain(['coin'], 26); },
		fuel: function () { toast('Fuel level restored.'); rain(['rocket'], 18); },
		meteor: function () { toast('Meteor shower incoming.'); rain(['star', 'spark'], 40); },
		orbit: function () { toast('Stable orbit achieved.'); rain(['ufo'], 24); },
		sudo: function () { toast('leo is not in the sudoers file. This incident will be reported.'); },
		alien: function () { toast('They are already here.'); rain(['ufo'], 16); },
		party: function () {
			var on = document.body.classList.toggle('party');
			toast(on ? 'Party mode ON (type party again to stop)' : 'Party mode off');
			if (on) rain(['conf', 'conf', 'star', 'spark'], 40);
		}
	};
	var buf = '';
	var konami = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'], ki = 0;
	addEventListener('keydown', function (e) {
		if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
		// konami code
		ki = (e.key === konami[ki] || e.key.toLowerCase() === konami[ki]) ? ki + 1 : (e.key === konami[0] ? 1 : 0);
		if (ki === konami.length) {
			ki = 0;
			toast('↑↑↓↓←→←→ B A   +30 lives!');
			rain(['rocket', 'ufo', 'star', 'coin', 'spark', 'heart'], 70);
		}
		// typed words
		if (e.key.length !== 1) return;
		buf = (buf + e.key.toLowerCase()).slice(-12);
		for (var w in secrets) if (buf.slice(-w.length) === w) { buf = ''; secrets[w](); break; }
	});

	// c) double-click the footer copyright
	var copy = document.querySelector('footer p');
	if (copy) copy.addEventListener('dblclick', function (e) {
		burst(e.clientX, e.clientY, ['heart', 'spark', 'star'], 14);
		toast('Made with love, PHP, and too much stardust.');
	});

	// d) console greeting for the curious
	try {
		console.log('%cHey, fellow developer!', 'font-size:16px;font-weight:bold;color:#38bdf8');
		console.log('Try typing: kasir, fuel, meteor, orbit, alien, party, sudo — or the Konami code.');
	} catch (e) {}
})();
