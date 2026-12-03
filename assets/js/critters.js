// Little critters + easter eggs. Everything lives in #critters (pointer-events: none
// except the clickable characters), so it never blocks the page underneath.
(function () {
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

	// burst of emoji flying out of a point (Web Animations API, cleans itself up)
	function burst(x, y, list, n) {
		for (var i = 0; i < n; i++) {
			var e = document.createElement('span');
			e.className = 'cr-emoji';
			e.textContent = pick(list);
			e.style.left = x + 'px';
			e.style.top = y + 'px';
			e.style.fontSize = rnd(1, 1.9) + 'rem';
			layer.appendChild(e);
			var a = rnd(0, Math.PI * 2), d = rnd(60, 220);
			e.animate([
				{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 },
				{ transform: 'translate(calc(-50% + ' + Math.cos(a) * d + 'px),calc(-50% + ' + (Math.sin(a) * d - 60) + 'px)) rotate(' + rnd(-200, 200) + 'deg)', opacity: 1, offset: .6 },
				{ transform: 'translate(calc(-50% + ' + Math.cos(a) * d * 1.1 + 'px),calc(-50% + ' + (Math.sin(a) * d + 160) + 'px))', opacity: 0 }
			], { duration: rnd(900, 1500), easing: 'ease-out' }).onfinish = e.remove.bind(e);
		}
	}

	// emoji raining from the top of the viewport
	function rain(list, n) {
		for (var i = 0; i < n; i++) (function (i) {
			setTimeout(function () {
				var e = document.createElement('span');
				e.className = 'cr-emoji';
				e.textContent = pick(list);
				e.style.left = rnd(0, 100) + '%';
				e.style.top = '-3rem';
				e.style.fontSize = rnd(1.3, 2.6) + 'rem';
				layer.appendChild(e);
				e.animate([
					{ transform: 'translateY(0) rotate(0)' },
					{ transform: 'translateY(' + (innerHeight + 80) + 'px) rotate(' + rnd(-360, 360) + 'deg)' }
				], { duration: rnd(2200, 4200), easing: 'cubic-bezier(.4,0,1,1)' }).onfinish = e.remove.bind(e);
			}, i * 70);
		})(i);
	}

	// ---------- 1. the cat ----------
	var cat = document.createElement('div');
	cat.id = 'cat';
	cat.innerHTML = '<span class="face">🐈</span><span class="zzz">z z</span><span class="say"></span>';
	layer.appendChild(cat);
	var face = cat.querySelector('.face'), say = cat.querySelector('.say'), sayT;
	var C = { x: rnd(40, innerWidth - 100), dir: 1, mode: 'walk', until: 0, clicks: 0, w: 48 };
	var mouse = { x: -1, y: -1 };
	// the cat emoji faces left on most systems; flip when walking right
	function setMode(m, ms) {
		C.mode = m;
		C.until = performance.now() + ms;
		cat.className = m;
		face.textContent = m === 'sit' ? '😺' : '🐈';
	}
	function speak(t) {
		say.textContent = t;
		say.classList.add('on');
		clearTimeout(sayT);
		sayT = setTimeout(function () { say.classList.remove('on'); }, 1800);
	}
	var lines = ['meow!', 'purr…', 'feed me 🐟', 'nice portfolio', 'hire Leo plz', 'zzz…no', 'wanna see a trick?', '*knocks your coffee off*', 'mrrp?', 'I debug at night'];
	cat.addEventListener('click', function (ev) {
		C.clicks++;
		cat.classList.remove('jump');
		void cat.offsetWidth;
		cat.classList.add('jump');
		setTimeout(function () { cat.classList.remove('jump'); }, 520);
		var r = cat.getBoundingClientRect();
		burst(r.left + 24, r.top, ['❤️', '💖', '✨'], 5);
		if (C.mode === 'sleep') { setMode('walk', rnd(3000, 6000)); speak('I was awake!'); }
		else speak(pick(lines));
		if (C.clicks % 7 === 0) {
			toast('🐈 Cat party unlocked!');
			rain(['🐱', '🐈', '😻', '🐾', '🐟'], 30);
		}
		ev.stopPropagation();
	});
	addEventListener('mousemove', function (e) { mouse.x = e.clientX; mouse.y = e.clientY; }, { passive: true });
	setMode('walk', 4000);
	var last = performance.now();
	(function loop(now) {
		var dt = Math.min(now - last, 50) / 1000; last = now;
		var chase = fine && mouse.y > innerHeight - 220 && mouse.x >= 0 && C.mode !== 'sleep';
		if (chase) {
			var d = mouse.x - C.w / 2 - C.x;
			if (Math.abs(d) > 30) { C.dir = d > 0 ? 1 : -1; if (C.mode !== 'walk') setMode('walk', 2000); C.x += C.dir * 150 * dt; }
			else if (C.mode === 'walk') setMode('sit', 1500);
		} else if (now > C.until) {
			var r = Math.random();
			if (r < .45) setMode('walk', rnd(3000, 7000));
			else if (r < .75) setMode('sit', rnd(2000, 4000));
			else setMode('sleep', rnd(5000, 9000));
			if (C.mode === 'walk' && Math.random() < .5) C.dir *= -1;
		} else if (C.mode === 'walk') {
			C.x += C.dir * 55 * dt;
		}
		var max = innerWidth - C.w - 70; // keep clear of the theme button
		if (C.x < 4) { C.x = 4; C.dir = 1; }
		if (C.x > max) { C.x = max; C.dir = -1; }
		face.style.scale = C.dir > 0 ? '-1 1' : '1 1';
		cat.style.transform = 'translateX(' + C.x.toFixed(1) + 'px)';
		requestAnimationFrame(loop);
	})(last);

	// ---------- 2. butterfly that lazily follows the cursor ----------
	if (fine) {
		var bf = document.createElement('div');
		bf.id = 'bfly';
		bf.className = 'cr-emoji';
		bf.innerHTML = '<span>🦋</span>';
		layer.appendChild(bf);
		var B = { x: innerWidth / 2, y: innerHeight / 2 }, t0 = 0;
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

	// ---------- 3. random fly-bys ----------
	var flyers = [
		{ e: '🛸', n: 'UFO', say: '👽 take me to your recruiter', fx: ['👽', '✨', '🌟'] },
		{ e: '🚀', n: 'rocket', say: '🚀 shipped to prod!', fx: ['🔥', '✨', '💥'] },
		{ e: '🐦', n: 'bird', say: '🐦 tweet tweet (API response 200)', fx: ['🪶', '🎵'] },
		{ e: '🧞', n: 'genie', say: '🧞 I grant one bug fix', fx: ['✨', '💫'] },
		{ e: '🐉', n: 'dragon', say: '🐉 you found the dragon', fx: ['🔥', '💨'] }
	];
	function flyby() {
		if (document.hidden) return schedule();
		var f = pick(flyers), ltr = Math.random() < .5, y = rnd(12, 55);
		var el = document.createElement('span');
		el.className = 'cr-emoji cr-fly';
		el.textContent = f.e;
		el.style.top = y + 'vh';
		el.style.left = '0';
		layer.appendChild(el);
		var from = ltr ? -80 : innerWidth + 80, to = ltr ? innerWidth + 80 : -80;
		var anim = el.animate([
			{ transform: 'translate(' + from + 'px,0) scaleX(' + (ltr ? -1 : 1) + ')' },
			{ transform: 'translate(' + (from + to) / 2 + 'px,' + rnd(-60, 60) + 'px) scaleX(' + (ltr ? -1 : 1) + ')', offset: .5 },
			{ transform: 'translate(' + to + 'px,0) scaleX(' + (ltr ? -1 : 1) + ')' }
		], { duration: rnd(7000, 11000), easing: 'linear' });
		anim.onfinish = function () { el.remove(); };
		el.addEventListener('click', function () {
			var r = el.getBoundingClientRect();
			burst(r.left + 16, r.top + 16, f.fx, 12);
			toast(f.say);
			el.remove();
		});
		schedule();
	}
	function schedule() { setTimeout(flyby, rnd(18000, 40000)); }
	setTimeout(flyby, 6000);

	// ---------- 4. easter eggs ----------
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
			burst(e.clientX, e.clientY, ['🎉', '🎊', '✨', '⭐', '💖'], 28);
			toast('🎉 You found me! Hi, I’m Leo.');
		});
	}

	// b) hidden words: just type them anywhere (not inside a form field)
	var secrets = {
		kasir: function () { toast('💰 Kasir Pintar: payments settle exactly once.'); rain(['💰', '🪙', '💵'], 26); },
		coffee: function () { toast('☕ Fuel level restored.'); rain(['☕', '🥤', '🍩'], 18); },
		sakura: function () { toast('🌸 Sakura season'); rain(['🌸', '🌸', '💮'], 40); },
		flutter: function () { toast('🦋 Flutter, but the other kind.'); rain(['🦋'], 24); },
		sudo: function () { toast('leo is not in the sudoers file. This incident will be reported.'); },
		party: function () {
			var on = document.body.classList.toggle('party');
			toast(on ? '🥳 Party mode ON (type party again to stop)' : 'Party mode off');
			if (on) rain(['🎉', '🎊', '🥳', '🎈'], 30);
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
			toast('⬆⬆⬇⬇⬅➡⬅➡🅱🅰  +30 lives!');
			rain(['🐱', '🐈', '🚀', '👾', '🍄', '⭐', '👻'], 70);
		}
		// typed words
		if (e.key.length !== 1) return;
		buf = (buf + e.key.toLowerCase()).slice(-12);
		for (var w in secrets) if (buf.slice(-w.length) === w) { buf = ''; secrets[w](); break; }
	});

	// c) double-click the footer copyright
	var copy = document.querySelector('footer p');
	if (copy) copy.addEventListener('dblclick', function (e) {
		burst(e.clientX, e.clientY, ['©️', '👋', '✨'], 14);
		toast('Made with ❤️, PHP, and too much coffee.');
	});

	// d) console greeting for the curious
	try {
		console.log('%c👋 Hey, fellow developer!', 'font-size:16px;font-weight:bold;color:#38bdf8');
		console.log('Try typing: kasir, coffee, sakura, flutter, party, sudo — or the Konami code. Pet the cat while you’re at it.');
	} catch (e) {}
})();
