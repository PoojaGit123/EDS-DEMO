import { fetchPlaceholders } from '../../scripts/placeholders.js';

const PAGE_SIZE = 10;
const placeholders = await fetchPlaceholders();
/**
 * Fetches the JSON data from the link authored in the block
 * @param {string} href URL of the JSON sheet
 * @returns {Promise<Array>} Array of employee records
 */
async function fetchEmployees(href) {
  const resp = await fetch(href);
  if (!resp.ok) throw new Error(`Failed to fetch ${href}`);
  const json = await resp.json();
  return json.data || [];
}

/**
 * Renders a table body rows for the given slice of employees
 * @param {Array} employees
 * @param {Array} headers
 * @returns {DocumentFragment}
 */
function renderRows(employees, headers) {
  const fragment = document.createDocumentFragment();
  employees.forEach((emp) => {
    const tr = document.createElement('tr');
    headers.forEach((key) => {
      const td = document.createElement('td');
      td.setAttribute('data-label', key);
      const span = document.createElement('span');
      span.textContent = emp[key] ?? '';
      td.append(span);
      tr.append(td);
    });
    fragment.append(tr);
  });
  return fragment;
}

/**
 * Loads and decorates the employee-list block
 * @param {Element} block
 */
export default async function decorate(block) {
  // Extract JSON link from authored content
  const link = block.querySelector('a');
  if (!link) return;
  const { href } = link;
  block.textContent = '';

  // Fetch employees
  let employees = [];
  try {
    employees = await fetchEmployees(href);
  } catch (e) {
    block.textContent = 'Failed to load employee data.';
    return;
  }

  if (!employees.length) {
    block.textContent = 'No employees found.';
    return;
  }

  // Derive column headers from first record key order
  const headers = Object.keys(employees[0]);

  // Build table
  const table = document.createElement('table');
  table.className = 'employee-list-table';

  // Table header
  const thead = document.createElement('thead');
  const headerRow = document.createElement('tr');
  headers.forEach((key) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = key;
    headerRow.append(th);
  });
  thead.append(headerRow);
  table.append(thead);

  // Table body
  const tbody = document.createElement('tbody');
  table.append(tbody);

  block.append(table);

  // Load more button
  const loadMoreWrapper = document.createElement('div');
  loadMoreWrapper.className = 'employee-list-load-more';
  const loadMoreBtn = document.createElement('button');
  loadMoreBtn.type = 'button';
  const { loadMore } = placeholders;
  loadMoreBtn.textContent = loadMore ?? 'Load More';
  loadMoreWrapper.append(loadMoreBtn);
  block.append(loadMoreWrapper);

  // Render first page
  let offset = 0;

  function renderNextPage() {
    const slice = employees.slice(offset, offset + PAGE_SIZE);
    tbody.append(renderRows(slice, headers));
    offset += slice.length;
    if (offset >= employees.length) {
      loadMoreWrapper.hidden = true;
    }
  }

  renderNextPage();

  loadMoreBtn.addEventListener('click', renderNextPage);
}
