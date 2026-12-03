#!/usr/bin/env python3
"""Build the Assignment 3 submission Word document with code + screenshots."""
import os
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml.ns import qn
from docx.oxml import OxmlElement

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, '.shots')
STUDENT_NAME = 'DinaJY'
STUDENT_ID = '2024111534'

doc = Document()

# ---- base style ----
normal = doc.styles['Normal']
normal.font.name = 'Calibri'
normal.font.size = Pt(11)


def shade(paragraph, fill='F2F2F2'):
    pPr = paragraph._p.get_or_add_pPr()
    shd = OxmlElement('w:shd')
    shd.set(qn('w:val'), 'clear')
    shd.set(qn('w:fill'), fill)
    pPr.append(shd)


def add_code_file(rel_path, caption):
    h = doc.add_paragraph()
    r = h.add_run(caption)
    r.bold = True
    r.font.size = Pt(10.5)
    with open(os.path.join(ROOT, rel_path), 'r', encoding='utf-8') as f:
        lines = f.read().rstrip('\n').split('\n')
    p = doc.add_paragraph()
    shade(p)
    pf = p.paragraph_format
    pf.space_before = Pt(2)
    pf.space_after = Pt(8)
    pf.line_spacing = 1.0
    run = p.add_run()
    run.font.name = 'Consolas'
    run.font.size = Pt(9)
    for i, line in enumerate(lines):
        if i:
            run.add_break()
        run.add_text(line if line else ' ')


def add_image(filename, width=6.3, caption=None):
    path = os.path.join(SHOTS, filename)
    doc.add_picture(path, width=Inches(width))
    doc.paragraphs[-1].alignment = WD_ALIGN_PARAGRAPH.CENTER
    if caption:
        c = doc.add_paragraph()
        c.alignment = WD_ALIGN_PARAGRAPH.CENTER
        cr = c.add_run(caption)
        cr.italic = True
        cr.font.size = Pt(9.5)
        cr.font.color.rgb = RGBColor(0x55, 0x55, 0x55)


def add_bullet(text, bold_lead=None):
    p = doc.add_paragraph(style='List Bullet')
    if bold_lead:
        r1 = p.add_run(bold_lead)
        r1.bold = True
        p.add_run(text)
    else:
        p.add_run(text)
    return p


# ================= Title =================
t = doc.add_paragraph()
t.alignment = WD_ALIGN_PARAGRAPH.CENTER
r = t.add_run('COMP229 – Web Application Development')
r.bold = True
r.font.size = Pt(16)

t2 = doc.add_paragraph()
t2.alignment = WD_ALIGN_PARAGRAPH.CENTER
r2 = t2.add_run('Assignment 3: Online Market Application – Node.js, Express REST APIs & MongoDB')
r2.bold = True
r2.font.size = Pt(13)

info = doc.add_paragraph()
info.alignment = WD_ALIGN_PARAGRAPH.CENTER
info.add_run(f'Name: {STUDENT_NAME}    |    Student ID: {STUDENT_ID}').bold = True

doc.add_paragraph()

# ================= Section 1 =================
h1 = doc.add_heading('1. MongoDB Database  (20 Marks)', level=1)

add_bullet('Marketplace', bold_lead='1a. Database name: ')
add_bullet('product', bold_lead='1b-i. Collection ')
for f in ['name: string', 'description: string', 'price: number', 'quantity: number', 'category: string']:
    p = doc.add_paragraph(f, style='List Bullet 2')
add_bullet('categories', bold_lead='1b-ii. Collection ')
doc.add_paragraph('name: string', style='List Bullet 2')
doc.add_paragraph('Categories seeded: Men, Women, teens.', style='List Bullet')

add_bullet('mongodb://127.0.0.1:27017/Marketplace', bold_lead='1c. Connection string (URI): ')

doc.add_paragraph('1d. Snapshot of the MongoDB database showing the collections and documents:')
add_image('02_mongo_db.png', width=6.5, caption='Figure 1. MongoDB Marketplace database, collections product / categories and documents')

# ================= Section 2 =================
doc.add_heading('2. Node.js Express App set up in Visual Studio Code  (25 Marks)', level=1)

doc.add_paragraph('2a. A Node.js app for the Marketplace was created and the Express web server was set up. '
                  'The following modules were installed and listed in package.json:')
add_bullet('express ^4.21.0 – web framework')
add_bullet('mongoose ^8.7.0 – MongoDB ODM')
add_bullet('cors ^2.8.5 – enable Cross-Origin Resource Sharing')
add_bullet('ejs ^3.1.10 – embedded JavaScript templating engine')
doc.add_paragraph('Start script: npm start  (runs node ./bin/www, listening on http://localhost:3000).')

doc.add_paragraph('2b. The app was run successfully; the VS Code IDE, project structure and running terminal are shown below.')
add_image('03_vscode.png', width=6.5, caption='Figure 2. VS Code: project explorer, route source and running terminal (server + MongoDB connected)')

doc.add_paragraph('The running application opened in the browser at http://localhost:3000 is shown in Section 5 below.')

# ================= Section 3 =================
doc.add_heading('3. DB Configuration, Model, Controller and Routes  (30 Marks)', level=1)

doc.add_paragraph('3a. MongoDB database configuration:')
add_code_file('config/db.js', 'config/db.js')

doc.add_paragraph('3b. Product and Category Mongoose models:')
add_code_file('models/productModel.js', 'models/productModel.js')
add_code_file('models/categoryModel.js', 'models/categoryModel.js')

doc.add_paragraph('3c. Controller implementing all CRUD operations:')
add_code_file('controllers/productController.js', 'controllers/productController.js')

doc.add_paragraph('3d. Routes handling all CRUD operations:')
add_code_file('routes/productRoutes.js', 'routes/productRoutes.js')

doc.add_paragraph('REST APIs exported by the application:')
api_lines = [
    'GET    /api/products            – get all Products',
    'GET    /api/products/:id        – get Product by id',
    'POST   /api/products            – add new Product',
    'PUT    /api/products/:id        – update Product by id',
    'DELETE /api/products/:id        – remove Product by id',
    'DELETE /api/products            – remove all Products',
    'GET    /api/products?name=[kw]  – find all Products whose name contains "kw"',
]
for line in api_lines:
    p = doc.add_paragraph()
    shade(p)
    r = p.add_run(line)
    r.font.name = 'Consolas'
    r.font.size = Pt(9.5)

# ================= Section 4 =================
doc.add_heading('4. REST API Testing  (5 Marks)', level=1)
doc.add_paragraph('All REST APIs above were tested with an HTTP client (Postman/Thunder style tool). '
                  'The request method, URL, request body and the response status code and body are captured below.')
add_image('04_postman_a.png', width=6.5, caption='Figure 3a. REST API tests (part 1): GET all, GET by id, GET search')
add_image('04_postman_b.png', width=6.5, caption='Figure 3b. REST API tests (part 2): POST, PUT, DELETE by id, DELETE all')

# ================= Section 5 =================
doc.add_heading('5. EJS Webpage – Get all Products  (15 Marks)', level=1)
doc.add_paragraph('An EJS view file was developed to render all products in a webpage. '
                  'The view template:')
add_code_file('views/index.ejs', 'views/index.ejs')
doc.add_paragraph('The rendered product list page in the browser:')
add_image('01_browser_page.png', width=6.5, caption='Figure 4. EJS webpage listing all products (Name: DinaJY, Student ID: 2024111534)')

# ================= Submission =================
doc.add_heading('Submitting Your Work', level=1)
add_bullet('Marketplace project archive: Marketplace.zip (attached with this document).', bold_lead='1. Zip archive: ')
add_bullet('https://github.com/<your-account>/<your-repository>  (push the project to your own GitHub account, '
           'then paste the repository link here).', bold_lead='2. GitHub link: ')
add_bullet('This Word document, showing all the snapshots above.', bold_lead='3. Word doc with snapshots: ')

note = doc.add_paragraph()
nr = note.add_run('Note: Late submissions incur a 10% deduction for each day late.')
nr.italic = True

OUT = os.path.join(os.path.dirname(ROOT), 'COMP229_Assignment3_DinaJY_2024111534.docx')
doc.save(OUT)
print('saved:', OUT)
