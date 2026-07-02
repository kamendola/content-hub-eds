export default function decorate(block) {
  const ul = document.createElement('ul');

  [...block.children].forEach((row) => {
    const li = document.createElement('li');
    while (row.firstElementChild) li.append(row.firstElementChild);

    let thumbnail;
    let metaText = '';

    [...li.children].forEach((cell) => {
      if (cell.querySelector('picture')) {
        cell.className = 'featured-assets-thumbnail';
        thumbnail = cell;
        return;
      }
      cell.className = 'featured-assets-body';

      let metaSeen = false;
      [...cell.children].forEach((p, i) => {
        if (p.querySelector('a')) {
          p.className = 'featured-assets-action-wrapper';
          p.querySelector('a').className = 'featured-assets-action';
        } else if (i === 0) {
          p.className = 'featured-assets-title';
        } else if (!metaSeen) {
          p.className = 'featured-assets-meta';
          metaSeen = true;
          metaText = p.textContent;
        }
      });
    });

    const kind = metaText.split('•')[0].trim();
    if (thumbnail && kind) {
      const badge = document.createElement('span');
      badge.className = 'featured-assets-badge';
      badge.textContent = kind;
      thumbnail.append(badge);
    }

    ul.append(li);
  });

  block.replaceChildren(ul);
}
