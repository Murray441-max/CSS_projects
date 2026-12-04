// BLOCK: REVIEWS-SCROLLER
const reviewsScrollerBlocks = document.querySelectorAll('.wp-block-meta-box-reviews-scroller');

[...reviewsScrollerBlocks].map(block => {
	let swiperEl = block.querySelector('swiper-container');
	// let slides = swiperEl.querySelectorAll('swiper-slide');

	let swiperConfig = {
		loop: true,
		slidesPerView: 'auto',
		spaceBetween: 10,
		grabCursor: true,
		centerInsufficientSlides: true,
		freeMode: {
			enabled: true,
			sticky: true,
			momentumRatio: 0.2
		},
	};
	
	Object.assign(swiperEl, swiperConfig);
	swiperEl.initialize();
});