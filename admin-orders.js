// Admin: take orders for a table, mark them paid and print the bill.
const orderForm = $('#order-form');
let cart = []; // [{ id, name, price, qty }]
const cash = (value) => '$' + Number(value).toFixed(2);

function drawCart() {
  $('#cart').replaceChildren(...cart.map((line) => {
    const li = document.createElement('li');
    li.append(cell('span', line.qty + ' x ' + line.name), cell('span', cash(line.price * line.qty)),
      smallButton('Remove', () => { cart = cart.filter((other) => other !== line); drawCart(); }));
    return li;
  }));
}

function bill(order) {
  const card = document.createElement('article');
  card.className = 'card bill';
  const list = document.createElement('ul');
  list.className = 'menu-list';
  const line = (label, value) => {
    const li = document.createElement('li');
    li.append(cell('span', label), cell('span', value));
    list.append(li);
  };
  order.order_items.forEach((item) => line(item.qty + ' x ' + item.name, cash(item.price * item.qty)));
  line('Subtotal', cash(order.subtotal));
  line('Sales tax (8.875%)', cash(order.tax));
  line('Total', cash(order.total));

  const actions = document.createElement('p');
  actions.className = 'no-print';
  const setStatus = async (status) => {
    await asUser('/rest/v1/orders?id=eq.' + order.id, { method: 'PATCH', body: { status } });
    await loadOrders();
  };
  if (order.status === 'open') {
    actions.append(smallButton('Mark paid', () => setStatus('paid')), smallButton('Cancel', () => setStatus('cancelled')));
  }
  actions.append(smallButton('Print bill', () => {
    card.classList.add('printing');
    window.print();
    card.classList.remove('printing');
  }));

  card.append(cell('h3', 'The Bay View'),
    cell('p', 'Bill #' + order.id + ' - Table ' + order.table_id + ' - ' + new Date(order.created_at).toLocaleString()),
    list, actions);
  return card;
}

async function loadOrders() {
  const midnight = new Date();
  midnight.setHours(0, 0, 0, 0);
  const [tables, dishes, open, paid] = await Promise.all([
    asUser('/rest/v1/restaurant_tables?select=*&order=id'),
    asUser('/rest/v1/menu_items?select=*&available=eq.true&order=position,name'),
    asUser('/rest/v1/orders?select=*,order_items(*)&status=eq.open&order=created_at'),
    asUser('/rest/v1/orders?select=*,order_items(*)&status=eq.paid&order=paid_at.desc&paid_at=gte.' + midnight.toISOString()),
  ]);
  if (!session) return;
  const tableBox = $('#order-table');
  const chosen = tableBox.value;
  tableBox.replaceChildren(...tables.map((t) => new Option(t.id + ' (' + t.seats + ' seats)', t.id)));
  if (chosen) tableBox.value = chosen;
  $('#order-dish').replaceChildren(...dishes.map((d) => {
    const option = new Option(d.name + ' - ' + cash(d.price), d.id);
    option.dataset.name = d.name;
    option.dataset.price = d.price;
    return option;
  }));
  $('#open-orders').replaceChildren(...(open.length ? open.map(bill) : [cell('p', 'No open orders.')]));
  $('#paid-orders').replaceChildren(...paid.map(bill));
  const sales = paid.reduce((sum, order) => sum + Number(order.total), 0);
  $('#sales').textContent = paid.length + (paid.length === 1 ? ' order, ' : ' orders, ') + cash(sales) + ' including tax';
}

$('#add-dish').addEventListener('click', () => {
  const option = $('#order-dish').selectedOptions[0];
  const qty = Number($('#order-qty').value);
  if (!option || !Number.isInteger(qty) || qty < 1 || qty > 50) return;
  const line = cart.find((l) => l.id === option.value);
  if (line) line.qty = Math.min(50, line.qty + qty);
  else cart.push({ id: option.value, name: option.dataset.name, price: Number(option.dataset.price), qty });
  drawCart();
});

orderForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  notice.hidden = true;
  const button = orderForm.querySelector('button[type="submit"]');
  button.disabled = true;
  try {
    if (!cart.length) throw new Error('Add at least one dish to the order.');
    await asUser('/rest/v1/rpc/create_order', {
      method: 'POST',
      body: { p_table: Number($('#order-table').value), p_items: cart.map(({ id, qty }) => ({ id, qty })) },
    });
    cart = [];
    drawCart();
    await loadOrders();
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
  }
});

$('#logout').addEventListener('click', () => { cart = []; });
TABS.orders = loadOrders;
