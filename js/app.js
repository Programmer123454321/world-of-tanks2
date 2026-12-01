const page = (location.pathname.split('/').pop() || 'index.html');
const rub = n => n.toLocaleString('ru-RU') + ' р.';
const SERVER = 'https://www.bing.com/search';

// не отправляем пустые значения (и нули в магазине)
function skipEmpty(form, zeroToo) {
  form.addEventListener('submit', () => form.querySelectorAll('input,select').forEach(el => {
    if (el.type === 'radio' || el.type === 'checkbox') return;
    const v = el.value.trim();
    if (v === '' || (zeroToo && +v === 0)) el.disabled = true;
  }));
}

function shop() {
  const form = document.getElementById('shopForm');
  form.action = SERVER;
  document.getElementById('items').innerHTML = SHOP.map(i => `<div class="col d-flex"><div class="border bg-white p-2 w-100">
  <div class="pic"><img src="${i.img}" alt="${i.title}"></div><div class="mt-2"><div>${i.title}</div><div>${i.desc}. Цена ${rub(i.price)}</div></div>
  <label class="mt-3">Заказать <input type="hidden" name="vendor_code" value="${i.code}"><input type="number" min="0" max="20" value="0" name="amount" style="width:4rem"></label></div></div>`).join('');
}

function program() {
  const d = PROGRAM,
    box = document.getElementById('people');
  document.getElementById('ptitle').textContent = d.program.title;
  document.getElementById('ptext').textContent = d.program.text;
  document.getElementById('pabout').textContent = d.program.about;
  document.getElementById('plink').href = d.program.url;
  box.innerHTML = d.people.map(p => `<div class="col"><div class="border bg-white p-1 pcard">
  ${p.photo?`<img class="ava" src="${p.photo}" alt="${p.name}" onerror="this.outerHTML='<div class=&quot;ava&quot;>${p.name.slice(0,1)}</div>'">`:`<div class="ava">${p.name.slice(0,1)}</div>`}
  <div class="p-4 pt-5"><div class="text-secondary">${p.role}</div><div class="fw-semibold">${p.name}</div><p class="mt-2">${p.about}</p>
  ${p.email?`<div><a href="mailto:${p.email}">${p.email}</a></div>`:''}${p.links.map(l=>`<div><a href="${l.u}">${l.t}</a></div>`).join('')}</div></div></div>`).join('');
}

function orderForm() {
  const form = document.getElementById('orderForm'),
    sel = document.getElementById('item_id');
  form.action = SERVER;
  sel.innerHTML = SHOP.map(i => `<option value="${i.id}">${i.title} — ${rub(i.price)}</option>`).join('');
  skipEmpty(form, false);
}
({
  'shop.html': shop,
  'program.html': program,
  'form.html': orderForm
})[page]?.();