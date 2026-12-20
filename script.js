// カードが画面に入ったら .in を付けてスライドさせる。
// 動いているカード自身は画面外にいるので、動かない外枠（.slide）のほうを監視する。
const slides = document.querySelectorAll('.slide');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      // 一気にスクロールして通り過ぎたカードも表示済みにする
      const passed = entry.boundingClientRect.bottom < 0;
      if (!entry.isIntersecting && !passed) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -20% 0px' });

  slides.forEach((slide) => observer.observe(slide));
} else {
  slides.forEach((slide) => slide.classList.add('in'));
}

// Tabキーでリンクに移動したときも、隠れたままにしない
slides.forEach((slide) => slide.addEventListener('focusin', () => slide.classList.add('in')));
