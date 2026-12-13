// Admin page: log in with Supabase Auth, then list bookings and change their status.
// Access is enforced by the database rules in admin.sql, not by this file.
const $ = (selector) => document.querySelector(selector);
const loginForm = $('#login');
const dashboard = $('#dashboard');
const notice = $('.notice');
const logoutButton = $('#logout');

const COLUMNS = {
  table_bookings: [['booking_at', 'When'], ['name', 'Name'], ['phone', 'Phone'], ['guests', 'Guests'], ['table_id', 'Table']],
  catering_requests: [['booking_at', 'When'], ['name', 'Name'], ['phone', 'Phone'], ['occasion', 'Occasion'], ['guests', 'People'], ['notes', 'Requests']],
};

// The login lasts until the browser tab is closed.
let session = JSON.parse(sessionStorage.getItem('session') || 'null');

function saveSession(data) {
  session = data && {
    access_token: data.access_token,
    refresh_token: data.refresh_token,
    expires: Date.now() + (data.expires_in - 60) * 1000,
  };
  if (session) sessionStorage.setItem('session', JSON.stringify(session));
  else sessionStorage.removeItem('session');
}

async function request(path, { method = 'GET', body, token, prefer } = {}) {
  const headers = { apikey: SUPABASE_KEY, 'Content-Type': 'application/json' };
  if (token) headers.Authorization = 'Bearer ' + token;
  if (prefer) headers.Prefer = prefer;
  const response = await fetch(SUPABASE_URL + path, {
    method, headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(15000),
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) {
    if (data?.message === 'NO_TABLE') data.message = 'No table is free at that time.';
    const error = new Error(data?.msg || data?.error_description || data?.message || 'Request failed');
    error.status = response.status;
    throw error;
  }
  return data;
}

// A request as the logged-in user, renewing the login when it is about to expire.
async function asUser(path, options = {}) {
  if (Date.now() > session.expires) {
    saveSession(await request('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', body: { refresh_token: session.refresh_token },
    }));
  }
  return request(path, { ...options, token: session.access_token });
}

function showError(error) {
  console.warn(error);
  if (session && (error.status === 401 || /refresh token/i.test(error.message))) {
    logout();
    error = new Error('Your login expired. Please log in again.');
  }
  notice.textContent = error.message;
  notice.hidden = false;
}

function showLogin() {
  loginForm.hidden = false;
  dashboard.hidden = true;
  logoutButton.hidden = true;
}

function logout() {
  if (session) request('/auth/v1/logout', { method: 'POST', token: session.access_token }).catch(() => {});
  saveSession(null);
  Object.keys(COLUMNS).forEach((name) => document.getElementById(name).replaceChildren());
  document.querySelectorAll('[data-private]').forEach((box) => box.replaceChildren());
  document.querySelectorAll('#dashboard form').forEach((form) => form.reset());
  showLogin();
}

async function openDashboard() {
  notice.hidden = true;
  if (!(await asUser('/rest/v1/rpc/is_admin', { method: 'POST', body: {} }))) {
    logout();
    throw new Error('This account is not an admin.');
  }
  loginForm.hidden = true;
  dashboard.hidden = false;
  logoutButton.hidden = false;
  await showTab('bookings');
}

// The other tabs add their own loader to this list.
const TABS = { bookings: () => loadAll() };

async function showTab(name) {
  document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tab === name)));
  document.querySelectorAll('[data-panel]').forEach((p) => { p.hidden = p.dataset.panel !== name; });
  await TABS[name]();
}

document.querySelectorAll('[data-tab]').forEach((button) => {
  button.addEventListener('click', () => { notice.hidden = true; showTab(button.dataset.tab).catch(showError); });
});

function today() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
}

async function loadAll() {
  const showPast = $('#past').checked;
  const filter = showPast ? '&order=booking_at.desc' : '&order=booking_at.asc&booking_at=gte.' + today();
  for (const name of Object.keys(COLUMNS)) {
    const rows = await asUser('/rest/v1/' + name + '?select=*' + filter);
    if (session) draw(name, rows);
  }
}

// Booking text comes from the public, so it is only ever added with textContent.
function cell(tag, content) {
  const node = document.createElement(tag);
  node.append(content);
  return node;
}

function actionButton(label, table, id, status) {
  const button = cell('button', label);
  button.type = 'button';
  button.className = 'button small';
  button.addEventListener('click', async () => {
    button.disabled = true;
    notice.hidden = true;
    try {
      const changed = await asUser('/rest/v1/' + table + '?id=eq.' + id, {
        method: 'PATCH', body: { status }, prefer: 'return=representation',
      });
      if (!changed.length) throw new Error('The booking was not changed.');
      await loadAll();
    } catch (error) {
      button.disabled = false;
      showError(error);
    }
  });
  return button;
}

function draw(name, rows) {
  const box = document.getElementById(name);
  if (!rows.length) {
    box.replaceChildren(cell('p', 'No bookings to show.'));
    return;
  }
  const head = document.createElement('tr');
  [...COLUMNS[name].map(([, label]) => label), 'Status', 'Actions'].forEach((label) => head.append(cell('th', label)));

  const table = document.createElement('table');
  table.append(head);
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    COLUMNS[name].forEach(([key]) => {
      const value = key === 'booking_at'
        ? new Date(row[key]).toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' })
        : row[key] ?? '-';
      const td = cell('td', value);
      if (key === 'name' || key === 'notes') td.className = 'wrap';
      tr.append(td);
    });
    const status = cell('td', row.status);
    status.className = 'status ' + row.status;
    const actions = document.createElement('td');
    actions.className = 'actions';
    if (row.status !== 'confirmed') actions.append(actionButton('Confirm', name, row.id, 'confirmed'));
    if (row.status !== 'cancelled') actions.append(actionButton('Cancel', name, row.id, 'cancelled'));
    tr.append(status, actions);
    table.append(tr);
  });
  box.replaceChildren(table);
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  notice.hidden = true;
  const button = loginForm.querySelector('button');
  button.disabled = true;
  try {
    saveSession(await request('/auth/v1/token?grant_type=password', {
      method: 'POST', body: { email: $('#email').value, password: $('#password').value },
    }));
    $('#password').value = '';
    await openDashboard();
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
  }
});

logoutButton.addEventListener('click', () => { notice.hidden = true; logout(); });
$('#refresh').addEventListener('click', () => { notice.hidden = true; loadAll().catch(showError); });
$('#past').addEventListener('change', () => loadAll().catch(showError));

// Called after all admin scripts have loaded.
function startAdmin() {
  if (session) openDashboard().catch(showError);
}
