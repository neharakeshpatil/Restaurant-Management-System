// Builds the menu pages and the dish page from the database.
// If it cannot be reached, the copy in menu-data.js is shown instead.
const CATEGORIES = { drinks: 'Drinks', appetizer: 'Appetizer', main: 'Main Course', dessert: 'Dessert' };

function el(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function link(href, text, className) {
  const a = el('a', text, className);
  a.href = href;
  return a;
}

const money = (value) => '$' + (Number.isInteger(value) ? value : value.toFixed(2));

async function loadDishes() {
  try {
    const response = await fetch(SUPABASE_URL + '/rest/v1/menu_items?select=*&order=position,name', {
      headers: { apikey: SUPABASE_KEY }, signal: AbortSignal.timeout(5000),
    });
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return await response.json();
  } catch (error) {
    console.warn('Using the saved menu:', error.message);
    return DISHES;
  }
}

function showMenu(box, dishes) {
  const lists = {};
  dishes.filter((dish) => dish.category === box.dataset.category).forEach((dish) => {
    if (!lists[dish.section]) {
      const card = el('section', '', 'card');
      lists[dish.section] = el('ul', '', 'menu-list');
      card.append(el('h2', dish.section), lists[dish.section]);
      box.append(card);
    }
    const name = el('span');
    name.append(link('dish.html?id=' + dish.id, dish.name));
    if (dish.bestseller) name.append(' ', el('span', 'Bestseller', 'badge'));
    const row = el('li');
    row.append(name, el('span', money(dish.price), 'price'));
    lists[dish.section].append(row);
  });
}

function showDish(box, dishes) {
  const id = new URLSearchParams(location.search).get('id');
  const dish = dishes.find((d) => d.id === id);
  if (!dish) {
    box.append(el('h1', 'Dish not found'), link('index.html', 'Back to home', 'button'));
    return;
  }
  document.title = dish.name + ' | The Bay View';
  if (dish.image) {
    const img = el('img');
    img.src = dish.image;
    img.alt = dish.name;
    box.append(img);
  }
  const back = el('p');
  back.append(link(dish.category + '.html', 'Back to ' + CATEGORIES[dish.category], 'button'));
  box.append(el('h1', dish.name), el('p', dish.description), el('p', money(dish.price), 'price'), back);

  const current = document.querySelector('.site-header a[href="' + dish.category + '.html"]');
  if (current) current.setAttribute('aria-current', 'page');
}

loadDishes().then((dishes) => {
  const menuBox = document.querySelector('[data-category]');
  if (menuBox) showMenu(menuBox, dishes);
  const dishBox = document.querySelector('#dish');
  if (dishBox) showDish(dishBox, dishes);
});
