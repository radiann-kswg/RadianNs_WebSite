// スクロール連動の出現アニメーションと、ページ内ナビの現在地表示。
// - [data-reveal] が画面に入ったら .is-visible を付ける（動きは stylesheet.sass 側で transform / opacity のみ）
// - prefers-reduced-motion: reduce のときは何もしない（要素は最初から表示されたまま）
// - [data-section] のうち画面中央にあるものを .section-nav の aria-current に反映する
// list-components / custom-scroll の Vue マウント後に要素をそろえるため、両スクリプトより後に読み込む。
document.addEventListener("DOMContentLoaded", () => {
	if (!("IntersectionObserver" in window)) return;

	const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
	if (!reduceMotion) {
		document.documentElement.classList.add("reveal-ready");
		const revealObserver = new IntersectionObserver(
			(entries, observer) => {
				entries.forEach((entry) => {
					if (!entry.isIntersecting) return;
					entry.target.classList.add("is-visible");
					observer.unobserve(entry.target);
				});
			},
			{ rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
		);
		document.querySelectorAll("[data-reveal]").forEach((element) => revealObserver.observe(element));
	}

	const navLinks = new Map(
		[...document.querySelectorAll(".section-nav a[href^='#']")].map((link) => [link.hash.slice(1), link])
	);
	if (navLinks.size === 0) return;
	const sectionObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				navLinks.forEach((link, id) => {
					if (id === entry.target.id) link.setAttribute("aria-current", "location");
					else link.removeAttribute("aria-current");
				});
			});
		},
		{ rootMargin: "-45% 0px -50% 0px" }
	);
	document.querySelectorAll("[data-section][id]").forEach((section) => sectionObserver.observe(section));
});
