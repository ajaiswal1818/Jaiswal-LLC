const dialog = document.querySelector('#case-dialog');
const body = document.querySelector('#case-content');
let opener;
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-case]');
  if (!trigger) return;
  const template = document.getElementById('case-' + trigger.dataset.case);
  if (!template) return;
  opener = trigger;
  body.replaceChildren(template.content.cloneNode(true));
  body.querySelector('h2').id = 'case-title';
  dialog.showModal();
  document.body.classList.add('dialog-open');
  dialog.scrollTop = 0;
});
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
document.addEventListener('keydown', event => { if (event.key === 'Escape' && dialog.open) dialog.close(); });
dialog.addEventListener('click', event => { if (event.target === dialog) { const r = dialog.getBoundingClientRect(); if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close(); } });
dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); opener?.focus(); });
document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    let count = 0;
    document.querySelectorAll('.lab-card').forEach(card => { card.hidden = button.dataset.filter !== 'all' && !card.dataset.category.split(' ').includes(button.dataset.filter); if (!card.hidden) count++; });
    document.querySelector('#filter-status').textContent = `${count} projects shown`;
  });
});
const navLinks = document.querySelectorAll('.nav-links a');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => { if (entry.isIntersecting) navLinks.forEach(a => a.classList.toggle('active', a.hash === '#' + entry.target.id)); });
  }, { rootMargin: '-15% 0px -60% 0px' });
  document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
}
