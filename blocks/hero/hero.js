export default function decorate(block) {
  let imageRow;
  const bodyRows = [];

  [...block.children].forEach((row) => {
    const cell = row.firstElementChild;
    if (!cell) return;

    if (cell.querySelector('picture')) {
      row.classList.add('hero-image');
      imageRow = row;
      return;
    }

    const paragraphs = [...cell.children].filter((child) => child.tagName === 'P');
    const isMeta = paragraphs.length > 0
      && paragraphs.length === cell.children.length
      && paragraphs.every((p) => p.textContent.includes(':'));

    if (isMeta) {
      const dl = document.createElement('dl');
      paragraphs.forEach((p) => {
        const [label, ...rest] = p.textContent.split(':');
        const item = document.createElement('div');
        const dt = document.createElement('dt');
        dt.textContent = label.trim();
        const dd = document.createElement('dd');
        dd.textContent = rest.join(':').trim();
        item.append(dt, dd);
        dl.append(item);
      });
      cell.replaceChildren(dl);
      row.classList.add('hero-meta');
    } else {
      row.classList.add('hero-content');
    }
    bodyRows.push(row);
  });

  const body = document.createElement('div');
  body.className = 'hero-body';
  body.append(...bodyRows);

  block.replaceChildren(body, ...(imageRow ? [imageRow] : []));
}
