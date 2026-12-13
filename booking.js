// Checks the booking forms and saves them to Supabase (tables are defined in supabase.sql).
const form = document.querySelector('form.booking');
const when = form.elements.booking;
const notice = form.querySelector('.notice');
const button = form.querySelector('button[type="submit"]');

function nowForInput() {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 16);
}

function checkDate() {
  when.min = nowForInput();
  when.setCustomValidity(when.value && when.value < when.min ? 'Please choose a future date and time.' : '');
}

when.addEventListener('focus', checkDate);
when.addEventListener('input', checkDate);
form.addEventListener('input', () => { notice.hidden = true; });
checkDate();

form.addEventListener('submit', (event) => {
  event.preventDefault();
  checkDate();
  if (!form.reportValidity()) return;
  saveBooking(Object.fromEntries(new FormData(form)));
});

function showNotice(text, ok) {
  notice.textContent = text;
  notice.classList.toggle('ok', ok);
  notice.hidden = false;
}

async function saveBooking({ booking, ...fields }) {
  notice.hidden = true;
  button.disabled = true;
  button.textContent = 'Sending...';
  const failed = 'Sorry, your request could not be sent. Please email thebayview@gmail.com.';

  try {
    const response = await fetch(SUPABASE_URL + '/rest/v1/' + form.dataset.table, {
      method: 'POST',
      headers: { apikey: SUPABASE_KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ ...fields, name: fields.name.trim(), booking_at: booking }),
      signal: AbortSignal.timeout(15000),
    });

    if (response.ok) {
      form.reset();
      showNotice('Your request has been sent. It is not confirmed until we contact you.', true);
    } else if (response.status === 409) {
      showNotice('We already have a request from this phone number for that date and time.', false);
    } else {
      const reason = await response.text();
      console.warn('Booking failed', response.status, reason);
      if (reason.includes('NO_TABLE')) showNotice('No table is free at that time. Please try another time.', false);
      else if (reason.includes('CLOSED')) showNotice('Tables can be booked from 6:00 am to 9:30 pm (10:30 pm at weekends).', false);
      else showNotice(failed, false);
    }
  } catch (error) {
    console.warn('Booking failed', error);
    showNotice(failed, false);
  } finally {
    button.disabled = false;
    button.textContent = 'Submit';
  }
}
