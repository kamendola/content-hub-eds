export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);

    const titleLink = li.querySelector('a');
    const href = titleLink ? titleLink.getAttribute('href') : '#';

    [...li.children].forEach((cell) => {
      cell.className = cell.querySelector('picture')
        ? 'linked-collections-thumbnail'
        : 'linked-collections-body';
    });

    if (titleLink) {
      const title = document.createElement('p');
      title.className = 'linked-collections-title';
      title.textContent = titleLink.textContent;
      titleLink.replaceWith(title);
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
