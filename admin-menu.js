// Admin: add, edit, hide and delete dishes.
const dishForm = $('#dish-form');
let editing = null; // id of the dish being edited

function slug(text) {
  return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/'/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'dish';
}

function clearDish() {
  editing = null;
  dishForm.reset();
  $('#dish-form-title').textContent = 'Add a dish';
}

function editDish(dish) {
  editing = dish.id;
  ['name', 'price', 'category', 'section', 'description'].forEach((key) => { dishForm.elements[key].value = dish[key]; });
  dishForm.elements.image.value = dish.image || '';
  dishForm.elements.bestseller.checked = dish.bestseller;
  dishForm.elements.available.checked = dish.available;
  $('#dish-form-title').textContent = 'Edit: ' + dish.name;
  dishForm.scrollIntoView();
}

function smallButton(label, action) {
  const button = cell('button', label);
  button.type = 'button';
  button.className = 'button small';
  button.addEventListener('click', () => { notice.hidden = true; Promise.resolve(action()).catch(showError); });
  return button;
}

async function loadMenu() {
  const dishes = await asUser('/rest/v1/menu_items?select=*&order=position,name');
  if (!session) return;
  $('#sections').replaceChildren(...[...new Set(dishes.map((d) => d.section))].map((s) => new Option(s)));

  const table = document.createElement('table');
  const head = document.createElement('tr');
  ['Dish', 'Page', 'Section', 'Price', 'On website', 'Actions'].forEach((label) => head.append(cell('th', label)));
  table.append(head);
  dishes.forEach((dish) => {
    const tr = document.createElement('tr');
    const name = cell('td', dish.name);
    name.className = 'wrap';
    const actions = document.createElement('td');
    actions.append(
      smallButton('Edit', () => editDish(dish)),
      smallButton('Delete', async () => {
        if (!confirm('Delete ' + dish.name + '?')) return;
        await asUser('/rest/v1/menu_items?id=eq.' + dish.id, { method: 'DELETE' });
        if (editing === dish.id) clearDish();
        await loadMenu();
      }),
    );
    tr.append(name, cell('td', dish.category), cell('td', dish.section),
      cell('td', '$' + dish.price.toFixed(2)), cell('td', dish.available ? 'Yes' : 'No'), actions);
    table.append(tr);
  });
  $('#menu-list').replaceChildren(table);
}

dishForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  notice.hidden = true;
  const f = dishForm.elements;
  const dish = {
    name: f.name.value.trim(), price: Number(f.price.value), category: f.category.value,
    section: f.section.value.trim(), description: f.description.value.trim(),
    image: f.image.value.trim() || null, bestseller: f.bestseller.checked, available: f.available.checked,
  };
  try {
    if (editing) {
      await asUser('/rest/v1/menu_items?id=eq.' + editing, { method: 'PATCH', body: dish });
    } else {
      await asUser('/rest/v1/menu_items', { method: 'POST', body: { id: slug(dish.name), ...dish } });
    }
    clearDish();
    await loadMenu();
  } catch (error) {
    if (error.status === 409) error.message = 'A dish with that name already exists.';
    showError(error);
  }
});

$('#dish-clear').addEventListener('click', clearDish);
TABS.menu = loadMenu;
