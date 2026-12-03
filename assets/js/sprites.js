// Hand-drawn cartoon SVG characters + small icons. Animated by assets/css/sprites.css.
// Characters face LEFT unless noted (rocket faces right).
window.SPR = (function () {
	function svg(vb, body, cls, style) {
		return '<svg class="spr ' + (cls || '') + '" viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg"' + (style ? ' style="' + style + '"' : '') + '>' + body + '</svg>';
	}

	function bird(b1, b2, b3) {
		return svg('0 0 84 62',
			'<path d="M64 30 L82 20 L80 38 Z" fill="var(--b2)"/>' +
			'<ellipse cx="42" cy="34" rx="27" ry="19" fill="var(--b1)"/>' +
			'<ellipse cx="37" cy="43" rx="17" ry="9" fill="var(--b3)"/>' +
			'<circle cx="25" cy="27" r="14" fill="var(--b1)"/>' +
			'<path d="M13 27 L1 32 L13 35 Z" fill="#fbbf24"/>' +
			'<circle cx="22" cy="24" r="4.6" fill="#fff"/><circle cx="21" cy="24.5" r="2.4" fill="#0f172a"/><circle cx="20.2" cy="23.6" r=".9" fill="#fff"/>' +
			'<path d="M18 16 Q22 11 27 15" stroke="var(--b2)" stroke-width="3" fill="none" stroke-linecap="round"/>' +
			'<g class="s-wing"><path d="M44 30 Q60 4 78 12 Q64 22 56 40 Z" fill="var(--b2)"/><path d="M50 30 Q62 14 74 14" stroke="var(--b3)" stroke-width="2" fill="none" opacity=".5"/></g>',
			'bird', '--b1:' + b1 + ';--b2:' + b2 + ';--b3:' + b3);
	}

	var s = {
		bird: bird('#38bdf8', '#0284c7', '#e0f2fe'),
		eagle: bird('#a16207', '#78350f', '#fde68a'),
		teal: bird('#2dd4bf', '#0f766e', '#ccfbf1'),

		ufo: svg('0 0 120 90',
			'<path class="s-beam" d="M42 56 L78 56 L104 90 L16 90 Z" fill="rgba(125,240,255,.28)"/>' +
			'<ellipse cx="60" cy="31" rx="10.5" ry="11.5" fill="#4ade80"/>' +
			'<ellipse cx="55.5" cy="30" rx="3" ry="4.6" fill="#052e16" transform="rotate(18 55.5 30)"/>' +
			'<ellipse cx="64.5" cy="30" rx="3" ry="4.6" fill="#052e16" transform="rotate(-18 64.5 30)"/>' +
			'<path d="M60 20 Q60 12 67 10" stroke="#4ade80" stroke-width="2" fill="none"/><circle class="s-blink" cx="67" cy="10" r="3" fill="#fde047"/>' +
			'<path d="M35 44 A25 25 0 0 1 85 44 Z" fill="rgba(170,240,255,.32)" stroke="#bff4ff" stroke-width="2"/>' +
			'<path d="M45 30 Q50 22 58 21" stroke="#fff" stroke-width="2.4" fill="none" opacity=".6" stroke-linecap="round"/>' +
			'<path d="M30 58 Q60 76 90 58 Q60 64 30 58Z" fill="#64748b"/>' +
			'<ellipse cx="60" cy="48" rx="54" ry="14" fill="#94a3b8"/>' +
			'<ellipse cx="60" cy="45" rx="47" ry="9" fill="#cbd5e1"/>' +
			'<circle class="s-light" cx="22" cy="50" r="4.2" fill="#fde047"/><circle class="s-light l2" cx="60" cy="56" r="4.2" fill="#f43f5e"/><circle class="s-light l3" cx="98" cy="50" r="4.2" fill="#22d3ee"/>', 'ufo'),

		alien: svg('0 0 72 96',
			'<g class="s-antl"><path d="M26 14 Q20 4 12 6" stroke="#22c55e" stroke-width="2.4" fill="none"/><circle class="s-blink" cx="12" cy="6" r="3.4" fill="#fde047"/></g>' +
			'<g class="s-antr"><path d="M46 14 Q52 4 60 6" stroke="#22c55e" stroke-width="2.4" fill="none"/><circle class="s-blink l2" cx="60" cy="6" r="3.4" fill="#22d3ee"/></g>' +
			'<rect x="26" y="74" width="7" height="16" rx="3.5" fill="#16a34a"/><rect x="39" y="74" width="7" height="16" rx="3.5" fill="#16a34a"/>' +
			'<path d="M24 56 Q36 50 48 56 L50 80 Q36 86 22 80 Z" fill="#22c55e"/>' +
			'<rect x="14" y="56" width="6" height="18" rx="3" fill="#22c55e" transform="rotate(12 17 58)"/>' +
			'<g class="s-wave"><rect x="52" y="54" width="6" height="18" rx="3" fill="#22c55e"/><circle cx="55" cy="73" r="4" fill="#4ade80"/></g>' +
			'<ellipse cx="36" cy="34" rx="23" ry="25" fill="#4ade80"/>' +
			'<ellipse cx="26" cy="34" rx="7.5" ry="10.5" fill="#052e16" transform="rotate(22 26 34)"/><ellipse cx="46" cy="34" rx="7.5" ry="10.5" fill="#052e16" transform="rotate(-22 46 34)"/>' +
			'<circle cx="24" cy="30" r="2.6" fill="#fff"/><circle cx="44" cy="30" r="2.6" fill="#fff"/>' +
			'<path d="M29 50 Q36 55 43 50" stroke="#14532d" stroke-width="2.4" fill="none" stroke-linecap="round"/>', 'alien'),

		astro: svg('0 0 84 112',
			'<rect x="12" y="40" width="16" height="36" rx="6" fill="#cbd5e1" stroke="#94a3b8" stroke-width="2"/>' +
			'<rect x="28" y="70" width="12" height="28" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><rect x="43" y="70" width="12" height="28" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/>' +
			'<rect x="27" y="92" width="14" height="11" rx="5" fill="#38bdf8"/><rect x="42" y="92" width="14" height="11" rx="5" fill="#38bdf8"/>' +
			'<rect x="14" y="48" width="12" height="26" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" transform="rotate(10 20 50)"/>' +
			'<rect x="24" y="44" width="36" height="36" rx="13" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
			'<rect x="33" y="55" width="18" height="12" rx="3" fill="#1e293b"/><circle cx="38" cy="61" r="2.2" fill="#22d3ee"/><circle cx="46" cy="61" r="2.2" fill="#f43f5e" class="s-blink"/>' +
			'<g class="s-wave"><rect x="58" y="46" width="12" height="26" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2"/><circle cx="64" cy="73" r="6" fill="#38bdf8"/></g>' +
			'<line x1="42" y1="9" x2="42" y2="1" stroke="#94a3b8" stroke-width="2"/><circle class="s-blink" cx="42" cy="2" r="2.8" fill="#f43f5e"/>' +
			'<circle cx="42" cy="31" r="23" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
			'<ellipse cx="44" cy="32" rx="16" ry="13" fill="#0f2a5c"/>' +
			'<ellipse cx="38" cy="27" rx="5.5" ry="3" fill="rgba(255,255,255,.6)" transform="rotate(-25 38 27)"/>' +
			'<circle cx="40" cy="33" r="1.8" fill="#7dd3fc"/><circle cx="49" cy="33" r="1.8" fill="#7dd3fc"/><path d="M41 38 Q45 41 49 38" stroke="#7dd3fc" stroke-width="1.6" fill="none" stroke-linecap="round"/>', 'astro'),

		rocket: svg('0 0 124 60',
			'<g class="s-flame"><path d="M24 30 L2 20 Q12 30 2 40 Z" fill="#fb923c"/><path d="M24 30 L10 25 Q16 30 10 35 Z" fill="#fde047"/></g>' +
			'<path d="M38 18 L24 3 L54 16 Z" fill="#ef4444"/><path d="M38 42 L24 57 L54 44 Z" fill="#ef4444"/>' +
			'<path d="M24 22 Q24 14 42 14 L82 14 Q110 18 120 30 Q110 42 82 46 L42 46 Q24 46 24 38 Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="2"/>' +
			'<path d="M90 15 Q110 19 120 30 Q110 41 90 45 Q98 30 90 15Z" fill="#ef4444"/>' +
			'<rect x="30" y="26" width="26" height="8" fill="#38bdf8" opacity=".55"/>' +
			'<circle cx="68" cy="30" r="10" fill="#0ea5e9" stroke="#94a3b8" stroke-width="3"/><circle cx="65" cy="27" r="3" fill="#fff" opacity=".7"/>', 'rocket', '').replace('class="spr rocket"', 'class="spr rocket"'),

		satellite: svg('0 0 124 64',
			'<g class="s-panel"><rect x="3" y="18" width="38" height="28" rx="2" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/><path d="M16 18V46M29 18V46M3 32H41" stroke="#93c5fd" stroke-width="1.4"/>' +
			'<rect x="83" y="18" width="38" height="28" rx="2" fill="#1d4ed8" stroke="#93c5fd" stroke-width="2"/><path d="M96 18V46M109 18V46M83 32H121" stroke="#93c5fd" stroke-width="1.4"/></g>' +
			'<path d="M41 32H50M74 32H83" stroke="#94a3b8" stroke-width="3"/>' +
			'<rect x="50" y="16" width="24" height="32" rx="4" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><rect x="50" y="28" width="24" height="6" fill="#b45309" opacity=".5"/>' +
			'<path d="M55 16 Q62 2 69 16Z" fill="#e2e8f0" stroke="#94a3b8" stroke-width="1.5"/><circle class="s-blink" cx="62" cy="40" r="2.4" fill="#f43f5e"/>', 'satellite'),

		cat: svg('0 0 112 82',
			'<g class="s-tail"><path d="M92 54 Q110 46 105 22" stroke="#f59e0b" stroke-width="10" fill="none" stroke-linecap="round"/></g>' +
			'<rect class="leg b" x="72" y="58" width="11" height="20" rx="5.5" fill="#d97706"/><rect class="leg a" x="30" y="58" width="11" height="20" rx="5.5" fill="#d97706"/>' +
			'<ellipse cx="64" cy="52" rx="35" ry="21" fill="#f59e0b"/>' +
			'<path d="M56 34 Q58 42 54 48M68 33 Q70 41 66 47M80 36 Q82 43 78 49" stroke="#d97706" stroke-width="4" fill="none" stroke-linecap="round"/>' +
			'<ellipse cx="60" cy="63" rx="22" ry="8" fill="#fde68a"/>' +
			'<rect class="leg a" x="82" y="58" width="11" height="20" rx="5.5" fill="#f59e0b"/><rect class="leg b" x="40" y="58" width="11" height="20" rx="5.5" fill="#f59e0b"/>' +
			'<path d="M9 26 L9 6 L24 18 Z" fill="#f59e0b"/><path d="M12 22 L12 11 L20 18 Z" fill="#fda4af"/>' +
			'<path d="M44 26 L44 6 L29 18 Z" fill="#f59e0b"/><path d="M41 22 L41 11 L33 18 Z" fill="#fda4af"/>' +
			'<circle cx="27" cy="38" r="20" fill="#f59e0b"/>' +
			'<path d="M20 20 Q22 26 20 30M27 19 Q27 25 27 29M34 20 Q32 26 34 30" stroke="#d97706" stroke-width="3" fill="none" stroke-linecap="round"/>' +
			'<ellipse cx="26" cy="46" rx="10" ry="7" fill="#fde68a"/>' +
			'<g class="eye-open"><circle cx="19" cy="37" r="4.6" fill="#0f172a"/><circle cx="35" cy="37" r="4.6" fill="#0f172a"/><circle cx="17.6" cy="35.6" r="1.4" fill="#fff"/><circle cx="33.6" cy="35.6" r="1.4" fill="#fff"/></g>' +
			'<g class="eye-closed"><path d="M14 38 Q19 43 24 38M30 38 Q35 43 40 38" stroke="#0f172a" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>' +
			'<path d="M23 43 L29 43 L26 47 Z" fill="#f43f5e"/><path d="M26 47 Q26 51 22 51M26 47 Q26 51 30 51" stroke="#7c2d12" stroke-width="1.6" fill="none" stroke-linecap="round"/>' +
			'<path d="M2 42 L14 44M2 49 L14 47M52 42 L40 44M52 49 L40 47" stroke="#fff7ed" stroke-width="1.4" opacity=".8"/>', 'cat'),

		butterfly: svg('0 0 52 44',
			'<path d="M26 22 Q2 0 4 19 Q6 32 26 25 Z" fill="#22d3ee"/><path d="M26 25 Q8 27 12 39 Q23 42 26 29Z" fill="#2563eb"/>' +
			'<path d="M26 22 Q50 0 48 19 Q46 32 26 25 Z" fill="#22d3ee"/><path d="M26 25 Q44 27 40 39 Q29 42 26 29Z" fill="#2563eb"/>' +
			'<circle cx="12" cy="17" r="3" fill="#fff" opacity=".7"/><circle cx="40" cy="17" r="3" fill="#fff" opacity=".7"/>' +
			'<ellipse cx="26" cy="25" rx="2.4" ry="11" fill="#0f172a"/><path d="M25 14 Q21 7 17 6M27 14 Q31 7 35 6" stroke="#0f172a" stroke-width="1.4" fill="none"/>', 'bfly')
	};

	// small particle icons (burst / rain). viewBox 0 0 24 24
	var CONF = ['#22d3ee', '#38bdf8', '#fde047', '#4ade80', '#f43f5e', '#fb923c', '#e0f2fe'];
	var icons = {
		star: function () { return '<polygon points="12,1 15,9 23,9.5 17,15 19,23 12,18.5 5,23 7,15 1,9.5 9,9" fill="#fde047"/>'; },
		spark: function () { return '<path d="M12 0 Q13 11 24 12 Q13 13 12 24 Q11 13 0 12 Q11 11 12 0Z" fill="#bff4ff"/>'; },
		heart: function () { return '<path d="M12 22 C2 14 1 7 6 4 C9 2 11 4 12 6 C13 4 15 2 18 4 C23 7 22 14 12 22Z" fill="#f43f5e"/>'; },
		coin: function () { return '<circle cx="12" cy="12" r="10.5" fill="#fbbf24" stroke="#b45309" stroke-width="2"/><circle cx="12" cy="12" r="7" fill="none" stroke="#b45309" stroke-width="1.2"/><path d="M12 7V17M9 9.5Q12 8 15 9.5M9 14.5Q12 16 15 14.5" stroke="#b45309" stroke-width="1.6" fill="none"/>'; },
		cup: function () { return '<path d="M4 9H18V16Q18 21 11 21Q4 21 4 16Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1.5"/><path d="M18 11H20Q23 11 22 15Q21 17 18 17" stroke="#94a3b8" stroke-width="1.8" fill="none"/><path d="M8 7Q6 4 8 2M12 7Q10 4 12 2" stroke="#bae6fd" stroke-width="1.5" fill="none" stroke-linecap="round"/><rect x="5.5" y="10.5" width="11" height="3" fill="#92400e"/>'; },
		petal: function () { return '<path d="M12 1 Q23 8 12 23 Q1 8 12 1Z" fill="#ffc2de"/><path d="M12 6V18" stroke="#f9a8d4" stroke-width="1.2"/>'; },
		conf: function () { return '<rect x="5" y="3" width="10" height="18" rx="2" fill="' + CONF[Math.floor(Math.random() * CONF.length)] + '" transform="rotate(25 12 12)"/>'; },
		catface: function () { return '<path d="M2 12 L3 1 L10 6 Q12 5.6 14 6 L21 1 L22 12 Q22 22 12 22 Q2 22 2 12Z" fill="#f59e0b"/><circle cx="8.5" cy="12" r="1.8" fill="#0f172a"/><circle cx="15.5" cy="12" r="1.8" fill="#0f172a"/><path d="M11 15 L13 15 L12 16.4Z" fill="#f43f5e"/>'; },
		ufo: function () { return '<path d="M7 11 A5 5 0 0 1 17 11Z" fill="#bff4ff"/><ellipse cx="12" cy="13" rx="11" ry="4" fill="#94a3b8"/><circle cx="6" cy="13.4" r="1" fill="#fde047"/><circle cx="12" cy="14.6" r="1" fill="#f43f5e"/><circle cx="18" cy="13.4" r="1" fill="#22d3ee"/>'; },
		rocket: function () { return '<path d="M12 1 Q18 7 16 17 L8 17 Q6 7 12 1Z" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/><circle cx="12" cy="9" r="2.4" fill="#0ea5e9"/><path d="M8 13 L3 19 L8 18ZM16 13 L21 19 L16 18Z" fill="#ef4444"/><path d="M10 18 Q12 24 14 18Z" fill="#fb923c"/>'; },
		butterfly: function () { return '<path d="M12 12Q1 2 2 10 3 16 12 13ZM12 12Q23 2 22 10 21 16 12 13ZM12 13Q4 15 6 20 11 21 12 15ZM12 13Q20 15 18 20 13 21 12 15Z" fill="#22d3ee"/><rect x="11" y="7" width="2" height="12" rx="1" fill="#0f172a"/>'; }
	};

	return {
		s: s,
		icon: function (name) {
			var f = icons[name] || icons.star;
			return '<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">' + f() + '</svg>';
		}
	};
})();
