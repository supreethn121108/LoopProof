# LoopProof 💧♻️

**LoopProof** connects residential apartments with surplus STP-treated wastewater directly to construction companies, industries, and landscaping services — verified for quality, priced fairly, and delivered on schedule.

- **Live Demo:** https://loopproof-kappa.vercel.app
- **Built For:** College Hackathon Prototype

## Features
- **Responsive Navigation Bar** with LoopProof branding and mobile menu.
- **Hero Section** explaining the circular water idea with **List Your Water** and **Find Water** actions.
- **How It Works** — interactive 4-step workflow toggle (**For Apartments** / **For Buyers**).
- **Live Demo Marketplace** — search and filter (`Construction`, `Landscaping`, `Industrial`), publish new apartment listings (`List Your Water`), request water pickups with live cost estimates (`Request Water`), and view saved request history (`localStorage`-persisted).
- **Benefits & Impact Estimator** — interactive slider calculating annual freshwater saved, Olympic pool equivalents, apartment monthly revenue, buyer savings, and tanker trips optimized.
- **Footer** with contact information and validated newsletter signup.

## Project Structure
```text
loopproof/
├── index.html
├── styles.css
├── script.js
├── README.md
└── assets/
    └── hero-water.jpg
```

## Run Locally
Open `index.html` directly in your browser, or serve the folder locally:
```bash
python -m http.server 4173
```
Then visit `http://127.0.0.1:4173`.
