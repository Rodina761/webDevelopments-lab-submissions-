const form = document.querySelector('form');
const list = document.querySelector('#list');
let editing = '';

async function request(method, id = '', data, show = true) {
  const url = '/courses' + (id ? '/' + id : '');
  try {
    const response = await fetch(url, {
      method, headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
    const result = await response.json();
    if (show || !response.ok) {
      document.querySelector('strong').textContent = method + ' ' + url + ' → ' + response.status;
      document.querySelector('pre').textContent = JSON.stringify(result, null, 2);
    }
    if (response.ok) return result;
  } catch {
    document.querySelector('strong').textContent = 'Server unavailable';
    document.querySelector('pre').textContent = 'Start the server and try again.';
  }
}

async function refresh(show = true) {
  const courses = await request('GET', '', undefined, show);
  if (!courses) return;
  list.textContent = courses.length ? '' : 'No courses yet.';
  for (const course of courses) {
    const item = document.createElement('article');
    item.textContent = course.title + ' · ' + course.price + ' · ' + course.enrolledStudents + ' enrolled';
    item.append(document.createElement('br'));
    const id = course._id;
    function action(label, handler) {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = handler;
      item.append(button);
    }
    action('View', () => request('GET', id));
    action('Edit', () => {
      editing = id;
      for (const input of form.querySelectorAll('input')) input.value = course[input.name];
      document.querySelector('#heading').textContent = 'Edit course';
      form.querySelector('button').textContent = 'Save changes';
      form.elements.price.focus();
    });
    action('Delete', async () => {
      if (confirm('Delete ' + course.title + '?') && await request('DELETE', id)) {
        if (editing === id) form.reset();
        await refresh(false);
      }
    });
    list.append(item);
  }
}

form.onreset = () => {
  editing = '';
  document.querySelector('#heading').textContent = 'New course';
  form.querySelector('button').textContent = 'Create course';
};
form.onsubmit = async event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  data.price = Number(data.price);
  if (data.enrolledStudents === '') delete data.enrolledStudents;
  else data.enrolledStudents = Number(data.enrolledStudents);
  if (await request(editing ? 'PATCH' : 'POST', editing, data)) {
    form.reset();
    await refresh(false);
  }
};
document.querySelector('#reload').onclick = () => refresh();
refresh();
