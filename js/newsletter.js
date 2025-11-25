export function initNewsletter() {
  const form = document.getElementById('newsletterForm');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    alert('¡Gracias por suscribirte a VoxelCore!');
    form.reset();
  });
}
