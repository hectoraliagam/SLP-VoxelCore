export function initTypewriter() {
  const heroText = document.querySelector('.hero-content h2');
  if (!heroText) return;

  const originalText = heroText.innerText;
  let currentIndex = 0;

  function typeWriter() {
    heroText.innerText = originalText.substring(0, currentIndex);
    currentIndex++;
    if (currentIndex > originalText.length) {
      currentIndex = 0;
      setTimeout(typeWriter, 3000);
    } else {
      setTimeout(typeWriter, 100);
    }
  }

  typeWriter();
}
