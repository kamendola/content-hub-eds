export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);

    [...li.children].forEach((cell) => {
      if (cell.querySelector('picture')) {
        cell.className = 'featured-assets-thumbnail';
        return;
      }
      cell.className = 'featured-assets-body';
      const link = cell.querySelector('a');
      if (link) {
        link.className = 'featured-assets-action';
        link.closest('p')?.classList.add('featured-assets-action-wrapper');
      }
    });

    ul.append(li);
  });

  block.replaceChildren(ul);
}
