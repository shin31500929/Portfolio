// カードが画面に入ったら .in を付けてスライドさせる。
// 動いているカード自身は画面外にいるので、動かない外枠（.slide）のほうを監視する。
const slides = document.querySelectorAll('.slide');

if ('IntersectionObserver' in window) {
  // 判定の範囲を上へ大きく広げ、画面より上にあるカードも「範囲内」とみなす。
  // こうすると、一気に移動してカードを飛び越えたときも切り替わる
  const above = '100000px 0px';

  const enter = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) entry.target.classList.add('in');
    }
  }, { rootMargin: `${above} -20% 0px` });

  // 上に戻ってカードが画面の下へ完全に出たら元に戻し、次に下へスクロールしたとき再びスライドさせる
  const leave = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) entry.target.classList.remove('in');
    }
  }, { rootMargin: `${above} 0px 0px` });

  slides.forEach((slide) => { enter.observe(slide); leave.observe(slide); });
} else {
  slides.forEach((slide) => slide.classList.add('in'));
}

// Tabキーでリンクに移動したときも、隠れたままにしない
slides.forEach((slide) => slide.addEventListener('focusin', () => slide.classList.add('in')));

// チーム開発・個人開発でカードを絞り込む
const filters = document.querySelectorAll('.filter button');
filters.forEach((button) => button.addEventListener('click', () => {
  const kind = button.dataset.filter;
  filters.forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
  slides.forEach((slide) => { slide.hidden = kind !== 'all' && slide.dataset.kind !== kind; });
}));
