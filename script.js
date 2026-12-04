// Publications filter: "Selected" shows items marked data-selected, "All" shows every item.
(function () {
  const tabs = document.querySelectorAll('.tab[data-filter]');
  const pubs = document.querySelectorAll('.pub');

  function apply(filter) {
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t.dataset.filter === filter)));
    pubs.forEach((p) => {
      p.hidden = filter === 'selected' && !p.hasAttribute('data-selected');
    });
  }

  tabs.forEach((t) => t.addEventListener('click', () => apply(t.dataset.filter)));
  apply('all');
})();
