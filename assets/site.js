// Menu telefon dan butang WhatsApp terapung, untuk semua halaman
{
  document.documentElement.classList.add('js');
  const nav = document.querySelector('header .nav'), links = nav && nav.querySelector('.navlinks');
  if (links) {
    const b = document.createElement('button');
    b.id = 'menu'; b.type = 'button';
    b.setAttribute('aria-label', 'Menu'); b.setAttribute('aria-expanded', 'false');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"><path d="M3 5h18M3 12h18M3 19h18"/></svg>';
    const set = on => { nav.classList.toggle('buka', on); b.setAttribute('aria-expanded', on); };
    b.addEventListener('click', () => set(!nav.classList.contains('buka')));
    links.addEventListener('click', () => set(false));
    nav.append(b);
    const wa = nav.querySelector('.btn'), f = document.createElement('a');
    f.id = 'fab'; f.className = 'btn btn-primary'; f.href = wa.href; f.target = '_blank'; f.rel = 'noopener';
    f.setAttribute('aria-label', 'WhatsApp DynoPOS');
    f.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 20.5l1.3-4.4A8.6 8.6 0 1 1 8 19.3z"/><path fill="currentColor" stroke="none" d="M8.9 7.2c.5-.4 1-.2 1.2.3l.6 1.4c.1.4 0 .7-.6 1.3.7 1.4 1.7 2.4 3.2 3 .6-.8.9-.9 1.3-.7l1.4.7c.5.3.6.6.4 1.1-.6 1.4-1.9 1.8-3.4 1.3-2.6-.9-4.400-2.700-5.200-5.200-.4-1.400 0-2.500 1.100-3.200z"/></svg>';
    document.body.append(f);
  }
}
