// Always-on background cast: UFOs, bird flocks, aliens, an astronaut, planets, shooting stars.
// Lives in a fixed layer behind the page content (see galaxy.css).
(function () {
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

	// crossing travellers: emoji, size(rem), seconds per crossing, top(vh), direction
	function cross(e, size, secs, top, right, cls, extra) {
		var d = add('gb ' + (right ? 'r' : 'l') + (cls ? ' ' + cls : ''), '<span>' + e + '</span>', {
			top: top + 'vh', fontSize: size + 'rem',
			animationDuration: secs + 's', animationDelay: (-rnd(0, secs)) + 's'
		});
		d.firstChild.style.animationDuration = (extra || rnd(2.5, 5)) + 's';
		return d;
	}

	// UFOs
	cross('🛸', 2.6, 46, 14, true);
	cross('🛸', 2, 62, 52, false);
	cross('🛸', 1.5, 80, 80, true);

	// bird flocks in loose V formations (same crossing time + staggered delay keeps the V)
	[[24, 58, true], [66, 74, false]].forEach(function (f) {
		var base = rnd(0, f[1]);
		[[0, 0], [1.6, -2.2], [1.6, 2.2], [3.2, -4.4], [3.2, 4.4]].forEach(function (o) {
			var b = cross('🐦', 1.5, f[1], f[0] + o[1], f[2], 'bird', 1.6);
			b.style.animationDelay = (-base + o[0] * (f[2] ? 1 : -1)) + 's';
		});
	});
	cross('🦅', 2.4, 90, 38, false, 'bird', 3.2); // lone eagle
	cross('🦉', 1.8, 70, 8, true, 'bird', 2.2); // night owl

	// satellite + rocket
	cross('🛰️', 1.8, 100, 90, false);
	cross('🚀', 2, 55, 70, true);

	// slow drifters
	add('gb-drift d1', '👽', { left: '8%', top: '30%', fontSize: '2.6rem', animationDuration: '19s' });
	add('gb-drift d2', '🧑‍🚀', { left: '78%', top: '56%', fontSize: '2.8rem', animationDuration: '26s' });
	add('gb-drift d2', '👾', { left: '45%', top: '84%', fontSize: '1.8rem', animationDuration: '15s' });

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
