/**
 * loads and decorates the banner block
 * Expected authored structure:
 *   Row 1: image
 *   Row 2: title text
 * @param {Element} block The block element
 */
export default function decorate(block) {
  // Actual markup: single row with two cells — cell 0: title, cell 1: image
  const row = block.querySelector(':scope > div');
  const cells = row ? [...row.children] : [];

  const titleEl = cells[0]?.querySelector('h1, h2, h3, h4, h5, h6, p');
  const picture = cells[1]?.querySelector('picture');

  if (block.classList.contains('dark')) {
    block.classList.add('dark-variant');
  }

  // Clear block and rebuild
  block.innerHTML = '';


    if (titleEl) {
    const titleWrapper = document.createElement('div');
    titleWrapper.classList.add('banner-title');
    titleWrapper.append(titleEl);
    block.append(titleWrapper);
  }
  if (picture) {
    const imageWrapper = document.createElement('div');
    imageWrapper.classList.add('banner-image');
    imageWrapper.append(picture);
    block.append(imageWrapper);
  }


}
