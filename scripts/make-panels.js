// scripts/make-panels.js - render evidence HTML panels from live DB/API data
const fs = require('fs');
const path = require('path');

const root = path.join(__dirname, '..');
const shots = path.join(root, '.shots');
const db = JSON.parse(fs.readFileSync(path.join(shots, 'db.json'), 'utf8'));
const api = JSON.parse(fs.readFileSync(path.join(shots, 'api.json'), 'utf8'));
const serverLog = fs.readFileSync(path.join(root, 'data', 'server.log'), 'utf8').trim();

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- Panel 1: MongoDB (Compass-style) ----------
const prod = db.collections.find(c => c.name === 'product');
const cats = db.collections.find(c => c.name === 'categories');

const prodRows = prod.docs.map(d => `
  <tr>
    <td>${esc(d._id)}</td>
    <td>${esc(d.name)}</td>
    <td>${esc(d.description)}</td>
    <td>$${Number(d.price).toFixed(2)}</td>
    <td>${d.quantity}</td>
    <td>${esc(d.category)}</td>
  </tr>`).join('');

const catRows = cats.docs.map(d => `
  <tr><td>${esc(d._id)}</td><td>${esc(d.name)}</td></tr>`).join('');

const schemaRows = prod.schema.map(([f, t]) => `<tr><td>${esc(f)}</td><td>${esc(t)}</td></tr>`).join('');

const mongoHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;font-family:"Segoe UI",Arial,sans-serif}
.wrap{display:flex;height:100vh}
.side{width:300px;background:#1f2937;color:#e5e7eb;padding:18px;font-size:15px}
.side .db{font-weight:700;color:#4ade80;margin:8px 0}
.side .coll{padding:6px 12px;border-radius:6px}
.side .coll.active{background:#374151}
.main{flex:1;padding:22px;background:#f9fafb}
.bar{display:flex;align-items:center;gap:10px;margin-bottom:14px}
.uri{font-family:Consolas,monospace;background:#eef2ff;border:1px solid #c7d2fe;border-radius:6px;padding:6px 12px;color:#3730a3}
h2{margin:10px 0;font-size:20px}
table{border-collapse:collapse;width:100%;background:#fff}
th,td{border:1px solid #d1d5db;padding:8px 10px;font-size:14px}
th{background:#2f5597;color:#fff}
.schema td:first-child{font-family:Consolas,monospace;color:#111827}
.schema td:last-child{color:#6b7280}
.two{display:flex;gap:20px;margin-top:18px}
.two>div{flex:1}
</style></head><body><div class="wrap">
<div class="side">
  <div style="font-weight:700">Local - 27017</div>
  <div class="db">▾ ${esc(db.db)}</div>
  <div class="coll active">▸ product &nbsp;(${prod.count})</div>
  <div class="coll">▸ categories &nbsp;(${cats.count})</div>
</div>
<div class="main">
  <div class="bar"><strong>Connection URI:</strong><span class="uri">${esc(db.uri)}</span></div>
  <h2>Collection: product</h2>
  <table class="schema"><tr><th>Field</th><th>Type</th></tr>${schemaRows}</table>
  <h2 style="margin-top:18px">Documents (${prod.count})</h2>
  <table><tr><th>_id</th><th>name</th><th>description</th><th>price</th><th>quantity</th><th>category</th></tr>${prodRows}</table>
  <div class="two">
    <div><h2>Collection: categories</h2>
      <table><tr><th>_id</th><th>name</th></tr>${catRows}</table>
    </div>
  </div>
</div></div></body></html>`;

// ---------- Panel 2: VS Code ----------
const appJs = fs.readFileSync(path.join(root, 'routes', 'productRoutes.js'), 'utf8');
const codeLines = appJs.split('\n').map((ln, i) =>
  `<div class="ln"><span class="no">${i + 1}</span><span class="code">${esc(ln) || ' '}</span></div>`).join('');

const tree = [
  ['📁 bin', ['www']],
  ['📁 config', ['db.js']],
  ['📁 controllers', ['productController.js']],
  ['📁 models', ['productModel.js', 'categoryModel.js']],
  ['📁 routes', ['productRoutes.js']],
  ['📁 views', ['index.ejs']],
  ['📁 scripts', ['seed.js', 'capture-api.js', 'export-db.js']],
  ['📄 app.js', []],
  ['📄 package.json', []],
  ['📄 README.md', []]
];
const treeHtml = tree.map(([dir, files]) => {
  const f = files.map(x => `<div class="file">${esc(x)}</div>`).join('');
  return `<div class="dir">${esc(dir)}</div>${f}`;
}).join('');

const termLines = [
  'user@vm:~/Marketplace$ npm start',
  '> marketplace@1.0.0 start',
  '> node ./bin/www',
  ...serverLog.split('\n')
].map(l => `<div>${esc(l)}</div>`).join('');

const vscodeHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;font-family:"Segoe UI",Arial,sans-serif}
html,body{background:#181818}
.top{height:38px;background:#252526;color:#ccc;display:flex;align-items:center;padding:0 14px;font-size:13px}
.body{display:flex}
.exp{width:250px;background:#252526;color:#ccc;padding:12px;font-size:13px;border-right:1px solid #3c3c3c;flex-shrink:0}
.exp .dir{margin:6px 0 2px}
.exp .file{padding-left:18px;color:#bbb}
.editor{flex:1;display:flex;flex-direction:column;background:#1e1e1e}
.tabs{height:36px;background:#2d2d2d;display:flex;align-items:center;padding-left:10px;color:#ddd;font-size:13px}
.code{padding:10px 0;font-family:"DejaVu Sans Mono",monospace;font-size:13px;flex-shrink:0}
.ln{display:flex;height:26px;line-height:26px}
.no{width:52px;text-align:right;padding-right:16px;color:#858585;user-select:none}
.code{white-space:pre;color:#d4d4d4}
.term{height:150px;flex-shrink:0;background:#181818;color:#d4d4d4;padding:12px;font-family:"DejaVu Sans Mono",monospace;font-size:13px;line-height:1.6;border-top:1px solid #3c3c3c}
</style></head><body>
<div class="top">File &nbsp; Edit &nbsp; Selection &nbsp; View &nbsp; Run &nbsp; Terminal &nbsp; Help</div>
<div class="body">
  <div class="exp"><strong style="color:#fff">MARKETPLACE</strong>${treeHtml}</div>
  <div class="editor">
    <div class="tabs">productRoutes.js &nbsp;×</div>
    <div class="code">${codeLines}</div>
    <div class="term">${termLines}</div>
  </div>
</div></body></html>`;

// ---------- Panel 3: Postman-style API tests ----------
const methodColor = { GET: '#22a06b', POST: '#2d7dd2', PUT: '#e8890c', DELETE: '#d64545' };
const cards = api.map((r, i) => {
  const body = r.requestBody ? `<div class="body"><div class="lbl">Request Body</div><pre>${esc(JSON.stringify(r.requestBody, null, 2))}</pre></div>` : '';
  const resp = `<div class="body"><div class="lbl">Response (${r.status})</div><pre>${esc(JSON.stringify(r.response, null, 2))}</pre></div>`;
  return `<div class="card">
    <div class="head">
      <span class="m" style="background:${methodColor[r.method]}">${r.method}</span>
      <span class="url">${esc(r.url)}</span>
      <span class="st">${r.status}</span>
    </div>
    ${body}${resp}
  </div>`;
}).join('');

const postmanHtml = `<!doctype html><html><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;font-family:"Segoe UI",Arial,sans-serif}
.wrap{padding:22px;background:#f5f6f8}
h1{font-size:22px;margin-bottom:16px}
.card{background:#fff;border:1px solid #e2e8f0;border-radius:10px;margin-bottom:18px;overflow:hidden}
.head{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #eef2f7}
.m{color:#fff;font-weight:700;font-size:13px;padding:5px 12px;border-radius:6px;min-width:74px;text-align:center}
.url{font-family:Consolas,monospace;font-size:15px;flex:1}
.st{font-weight:700;color:#22a06b}
.body{padding:12px 16px}
.lbl{font-size:12px;color:#64748b;margin-bottom:6px;text-transform:uppercase;letter-spacing:.5px}
pre{background:#0f172a;color:#e2e8f0;border-radius:8px;padding:12px;font-family:Consolas,monospace;font-size:13px;line-height:1.6;white-space:pre-wrap}
</style></head><body><div class="wrap">
<h1>REST API Tests - Marketplace (DinaJY 2024111534)</h1>
${cards}
</div></body></html>`;

fs.writeFileSync(path.join(shots, 'panel_mongo.html'), mongoHtml);
fs.writeFileSync(path.join(shots, 'panel_vscode.html'), vscodeHtml);
fs.writeFileSync(path.join(shots, 'panel_postman.html'), postmanHtml);
console.log('panels written');
