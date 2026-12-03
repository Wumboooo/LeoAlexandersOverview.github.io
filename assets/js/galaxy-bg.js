// Always-on background cast of cartoon characters (sprites.js): UFOs, bird flocks, aliens,
// an astronaut, planets, shooting stars. Lives in a fixed layer behind the page content.
(function () {
	if (!window.SPR) return;
	var layer = document.createElement('div');
	layer.id = 'gbg';
	layer.setAttribute('aria-hidden', 'true');
	// appended last (z-index 0) so it paints above #sky but below #wrapper (z-index 1)
	document.body.appendChild(layer);

	var rnd = function (a, b) { return a + Math.random() * (b - a); };
	function add(cls, html, css) {
		var d = document.createElement('div');
		d.className = cls;
		d.innerHTML = html;
		for (var k in css) d.style[k] = css[k];
		layer.appendChild(d);
		return d;
	}

	add('gb-planet', '', {});
	add('gb-planet2', '', {});

	// crossing travellers. width in rem, secs per crossing, top in vh, travelling right?,
	// facesRight = sprite natively faces right (rocket); everything else faces left
	function cross(sprite, w, secs, top, right, facesRight) {
		var flip = facesRight ? !right : right;
		var d = add('gb ' + (right ? 'r' : 'l') + (flip ? ' flip' : ''), '<span>' + sprite + '</span>', {
			top: top + 'vh', width: w + 'rem',
			animationDuration: secs + 's', animationDelay: (-rnd(0, secs)) + 's'
		});
		d.firstChild.style.animationDuration = rnd(2.5, 5) + 's';
		return d;
	}

	// UFOs (alien pilots included)
	cross(SPR.s.ufo, 7, 46, 14, true);
	cross(SPR.s.ufo, 5.5, 62, 52, false);
	cross(SPR.s.ufo, 4, 80, 78, true);

	// bird flocks in loose V formations (same crossing time + staggered delay keeps the V)
	[[24, 58, true], [64, 74, false]].forEach(function (f) {
		var base = rnd(0, f[1]);
		[[0, 0], [1.6, -3], [1.6, 3], [3.2, -6], [3.2, 6]].forEach(function (o) {
			var b = cross(SPR.s.bird, 3.2, f[1], f[0] + o[1], f[2]);
			b.style.animationDelay = (-base + o[0] * (f[2] ? 1 : -1)) + 's';
			b.firstChild.style.animationDuration = '1.6s';
		});
	});
	cross(SPR.s.eagle, 6, 90, 38, false);
	cross(SPR.s.teal, 4.4, 70, 8, true);

	// satellite + rocket
	cross(SPR.s.satellite, 5, 100, 88, false);
	cross(SPR.s.rocket, 6, 55, 70, true, true);

	// slow drifters
	add('gb-drift d1', SPR.s.alien, { left: '8%', top: '30%', width: '4.6rem', animationDuration: '19s' });
	add('gb-drift d2', SPR.s.astro, { left: '78%', top: '54%', width: '5rem', animationDuration: '26s' });
	add('gb-drift d2', SPR.s.alien, { left: '45%', top: '82%', width: '3rem', animationDuration: '15s' });

	// shooting stars every few seconds
	if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	(function shoot() {
		var s = add('gb-star', '', { left: rnd(10, 95) + 'vw', top: rnd(2, 45) + 'vh' });
		var a = s.animate([
			{ transform: 'rotate(150deg) translateX(0)', opacity: 0 },
			{ opacity: 1, offset: .15 },
			{ transform: 'rotate(150deg) translateX(' + rnd(380, 600) + 'px)', opacity: 0 }
		], { duration: rnd(700, 1100), easing: 'ease-in' });
		a.onfinish = function () { s.remove(); };
		setTimeout(shoot, rnd(2500, 7000));
	})();
})();
