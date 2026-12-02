/**
 * 通用轮播交互（产品轮播 / 品牌轮播 / 箱包轮播共用）
 *
 * 结构约定：
 * <section data-slider data-interval="4000">
 *   <div class="track">
 *     <div class="slide">…</div>
 *     …
 *   </div>
 *   <div class="dots">
 *     <button class="dot"></button>
 *     …
 *   </div>
 * </section>
 */
const CAROUSEL_SELECTOR = "[data-slider]";

function setupCarousel(root: HTMLElement) {
	const track = root.querySelector<HTMLElement>(".track");
	const dots = Array.from(root.querySelectorAll<HTMLButtonElement>(".dot"));
	if (!track || dots.length < 2) return;

	const delay = Number(root.dataset.interval) || 4000;
	const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
	let index = 0;
	let timer: number | undefined;

	const show = (i: number) => {
		index = (i + dots.length) % dots.length;
		track.style.transform = `translateX(-${index * 100}%)`;
		dots.forEach((dot, j) => dot.classList.toggle("on", j === index));
	};

	const stop = () => {
		if (timer !== undefined) window.clearInterval(timer);
	};

	const start = () => {
		if (reduced) return;
		stop();
		timer = window.setInterval(() => show(index + 1), delay);
	};

	dots.forEach((dot, i) =>
		dot.addEventListener("click", () => {
			show(i);
			start();
		}),
	);

	root.addEventListener("mouseenter", stop);
	root.addEventListener("mouseleave", start);
	start();
}

function initCarousels() {
	document.querySelectorAll<HTMLElement>(CAROUSEL_SELECTOR).forEach((root) => {
		// 幂等保护：脚本被多次引入或页面复用时不重复挂定时器
		if (root.dataset.carouselReady === "true") return;
		root.dataset.carouselReady = "true";
		setupCarousel(root);
	});
}

initCarousels();

/* 以后若启用 View Transitions，页面切换后可以重新初始化 */
document.addEventListener("astro:page-load", initCarousels);
