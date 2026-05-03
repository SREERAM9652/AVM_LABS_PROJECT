# Orthosquare Dental Plans - Landing Page

A premium, high-converting landing page for Orthosquare Dental Plans (AVMSmiles). This project features a modern UI, responsive design, and a custom backend for lead management with automated Excel exports.

## 🚀 Features

- **Modern & Responsive UI**: Built with a "Smile More, Pay Less" theme, optimized for all devices.
- **Dynamic Plan Comparison**: Interactive pricing cards and comparison tables for various dental plans (Solo, Family, KiddieGrin, etc.).
- **Lead Capture System**: Integrated inquiry form with Indian mobile number validation.
- **Automated Excel Export**: Backend automatically saves every form submission to a `submissions.xlsx` file.
- **User Feedback**: Real-time form validation and submission status updates.
- **Interactive Elements**: Smooth modal transitions, FAQ accordions, and hover effects.

## 🛠️ Technology Stack

### Frontend
- **HTML5**: Semantic structure.
- **CSS3**: Custom styling with a professional color palette, CSS Grid, and Flexbox.
- **JavaScript (Vanilla)**: DOM manipulation, form handling, and API integration.
- **Google Fonts**: "Poppins" for modern typography.

### Backend
- **Node.js**: Runtime environment.
- **Express.js**: Web framework for handling API requests.
- **xlsx**: Library for managing and writing Excel files.
- **CORS**: Middleware for cross-origin resource sharing.

## 📂 Project Structure

```text
├── backend/
│   ├── server.js           # Express server and API logic
│   ├── submissions.xlsx    # Generated lead database (Excel)
│   └── generate-sample.js  # Script to generate sample data
├── frontend/
│   ├── images/             # UI assets and icons
│   ├── index.html          # Main landing page
│   ├── script.js           # Frontend logic and form submission
│   └── style.css           # Styling and layout
├── package.json            # Project dependencies and scripts
└── README.md               # Project documentation
```

## ⚙️ Installation & Setup

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd THURAKA_SREERAM
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the server**:
   ```bash
   npm start
   ```

4. **Access the application**:
   Open your browser and navigate to `http://localhost:3000`.

## 📝 Lead Management

All leads collected through the "Enquire Now" or "Buy Plan" buttons are sent to the backend. The server processes the data and appends it to `backend/submissions.xlsx`.

**Data collected includes:**
- Date & Time
- Full Name
- Email Address
- Mobile Number
- City / Area
- PIN Code
- Selected Dental Plan

## 🎨 Design Aesthetics

The project follows modern web design principles:
- **Color Palette**: Professional blues (`#0076af`), vibrant oranges (`#ff6600`), and clean whites.
- **Typography**: Clean, sans-serif fonts for readability.
- **Visuals**: High-quality imagery and custom SVG icons.
