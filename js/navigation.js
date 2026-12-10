// Menyn. Adressens #del avgör vilken sida som visas.

PAGES.forEach(({ id, title }) => {
  const link = create('a', '', title);
  link.href = `#${id}`;
  $('#nav').append(link);
});

function showCurrentPage() {
  const menu = $('#nav');
  const hash = location.hash.slice(1);
  const current = PAGES.some(({ id }) => id === hash) ? hash : 'start';

  PAGES.forEach(({ id }, index) => {
    const link = menu.children[index];
    $(`#page-${id}`).hidden = id !== current;
    if (id === current) {
      link.setAttribute('aria-current', 'page');
      menu.scrollLeft = link.offsetLeft - menu.offsetLeft - 60;
    } else {
      link.removeAttribute('aria-current');
    }
  });

  // Simulatorerna ska inte fortsätta i bakgrunden.
  if (current !== 'kanban') pauseKaffi();
  if (current !== 'scrum') pauseSprint();
  scrollTo(0, 0);
}

addEventListener('hashchange', showCurrentPage);
showCurrentPage();
