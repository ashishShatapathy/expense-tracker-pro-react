## Project — Expense Tracker Pro

**Repo:** https://github.com/ashishShatapathy/expense-tracker-pro-react  
**Tech:** React, Vite, Recharts, SheetJS (xlsx), jsPDF + autotable, Framer Motion, UUID

### Overview
Expense Tracker Pro is a single-page application for managing personal expenses. It supports adding, editing and deleting expenses, visualizes spending with category-wise summaries and monthly graphs, and provides export options for Excel and PDF. The app includes a dark/light theme and smooth UI animations.

### Key Features
- Add / Edit / Delete expenses with notes and categories  
- Category-wise analytics dashboard (total per category)  
- Monthly expense graph (Recharts) showing spend trend by month  
- Filter by date-range (from / to) to analyze specific periods  
- Export filtered dataset to Excel (`.xlsx`) using SheetJS  
- Export filtered dataset to PDF using `jsPDF` + `jspdf-autotable`  
- Dark / Light theme toggle with saved preference  
- Smooth UI animations with Framer Motion

### Notable Implementation Points
- Frontend-only React app scaffolded with Vite for fast dev server + HMR.  
- Uses `uuid` to generate unique IDs for client-side data.  
- Client-side export uses `XLSX.utils.aoa_to_sheet` for Excel and `doc.autoTable` for PDF.  
- Theme persistence via `localStorage`.  
- Designed with responsive layout and clean card UI for quick resume demo.

### Run locally
```bash
# Clone
git clone https://github.com/ashishShatapathy/expense-tracker-pro-react.git
cd expense-tracker-pro-react

# Install
npm install

# Run
npm run dev
# open http://localhost:5173
