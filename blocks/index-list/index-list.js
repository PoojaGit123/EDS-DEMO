/**
 * loads and decorates the index-list block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  const link = block.querySelector('a');
  if (!link) return;

  const jsonUrl = link.href;
  block.innerHTML = '';

  let data = [];
  try {
    const resp = await fetch(jsonUrl);
    const json = await resp.json();
    data = json.data || [];
  } catch (e) {
    block.textContent = 'Failed to load index.';
    return;
  }

  const ul = document.createElement('ul');
  ul.className = 'index-list-cards';

  data.forEach((item) => {
    const li = document.createElement('li');
    li.className = 'index-list-card';

    li.innerHTML = `
      ${item.image ? `<div class="index-list-card-image"><img src="${item.image}" alt="${item.title || ''}" loading="lazy"></div>` : ''}
      <div class="index-list-card-body">
        <h3 class="index-list-card-title">
          <a href="${item.path}">${item.title || item.path}</a>
        </h3>
        ${item.description ? `<p class="index-list-card-description">${item.description}</p>` : ''}
        <span class="index-list-card-path">${item.path}</span>
      </div>
    `;

    ul.append(li);
  });

  block.append(ul);
}
