export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);

    const titleLink = li.querySelector('a');
    const href = titleLink ? titleLink.getAttribute('href') : '#';
    const titleWrapper = titleLink ? titleLink.closest('p') : null;

    let thumbnail;
    [...li.children].forEach((cell) => {
      if (cell.querySelector('picture')) {
        cell.className = 'linked-collections-thumbnail';
        thumbnail = cell;
        return;
      }
      cell.className = 'linked-collections-body';
    });

    if (titleWrapper) {
      titleWrapper.textContent = titleLink.textContent;
      titleWrapper.className = 'linked-collections-title';
    }

    const body = li.querySelector('.linked-collections-body');
    let countEl;
    if (body) {
      const rest = [...body.children].filter((p) => !p.classList.contains('linked-collections-title'));
      if (rest[0]) rest[0].className = 'linked-collections-description';
      if (rest[1]) {
        rest[1].className = 'linked-collections-count';
        [countEl] = [rest[1]];
      }
    }

    if (thumbnail && countEl) {
      const badge = document.createElement('span');
      badge.className = 'linked-collections-badge';
      badge.textContent = countEl.textContent;
      thumbnail.append(badge);
      countEl.remove();
    }

    const card = document.createElement('a');
    card.className = 'linked-collections-card';
    card.href = href;
    card.append(...li.children);
    li.append(card);

    ul.append(li);
  });

  block.replaceChildren(ul);
}
