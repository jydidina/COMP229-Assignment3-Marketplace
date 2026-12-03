// scripts/capture-api.js - exercise every REST endpoint and save real request/response evidence
const fs = require('fs');
const path = require('path');

const BASE = 'http://127.0.0.1:3000/api/products';
const shotsDir = path.join(__dirname, '..', '.shots');
fs.mkdirSync(shotsDir, { recursive: true });

const records = [];

async function call(method, url, body) {
  const opts = { method, headers: {} };
  if (body) opts.headers['Content-Type'] = 'application/json', opts.body = JSON.stringify(body);
  const res = await fetch(url, opts);
  const text = await res.text();
  let parsed;
  try { parsed = JSON.parse(text); } catch { parsed = text; }
  return { method, url: url.replace('http://127.0.0.1:3000', ''), status: res.status, requestBody: body || null, response: parsed };
}

(async () => {
  // 1. GET all
  records.push(await call('GET', BASE));

  // get an id
  const all = await (await fetch(BASE)).json();
  const firstId = all[0]._id;

  // 2. GET by id
  records.push(await call('GET', `${BASE}/${firstId}`));

  // 3. GET search by name
  records.push(await call('GET', `${BASE}?name=shirt`));

  // 4. POST new product
  const created = await call('POST', BASE, {
    name: 'Trail Running Shoes',
    description: 'Breathable mesh trail shoes',
    price: 79.99,
    quantity: 15,
    category: 'teens'
  });
  records.push(created);
  const newId = created.response._id;

  // 5. PUT update the created product
  records.push(await call('PUT', `${BASE}/${newId}`, {
    name: 'Trail Running Shoes (Updated)',
    price: 74.99,
    quantity: 18
  }));

  // 6. DELETE the created product
  records.push(await call('DELETE', `${BASE}/${newId}`));

  // 7. DELETE all products (response captured, DB reseeded afterwards)
  records.push(await call('DELETE', BASE));

  fs.writeFileSync(path.join(shotsDir, 'api.json'), JSON.stringify(records, null, 2));
  console.log('captured', records.length, 'requests');
  process.exit(0);
})();
