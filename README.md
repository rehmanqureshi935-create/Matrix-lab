# MATRIXLAB

**The Mathematics Behind Every Pixel** — our Linear Algebra university project: an interactive linear algebra lab showing how 2D transformation matrices power computer graphics.

**Live demo:** https://computegraphics.netlify.app

## Features
- **Interactive Lab:** translation, rotation, scaling and Compare All, with live matrices, vertex tables, step-by-step solutions and a mathematical verification suite
- **Homogeneous coordinates:** translation as a 3 × 3 matrix multiplication
- **Applications explorer:** animated real-world examples (games, animation, design, CAD, VR, vision)
- **Photo Studio:** transform your own image with a live T · R · Shear · S matrix (runs fully in your browser)
- **Quick quiz** and a **⌘K command palette**
- Responsive, keyboard accessible, reduced-motion friendly. No build step, no dependencies.

## Project structure
```
├── index.html
├── style.css
├── main.js                # matrix engine, lab, studio, quiz
├── transformations.py     # NumPy + Matplotlib verification script
├── requirements.txt       # Python dependencies
├── netlify.toml
├── LICENSE
└── README.md
```

## Run locally
Open `index.html`, or serve the folder: `python -m http.server 8000`

Python check: `pip install -r requirements.txt && python transformations.py`

## Deploy
Push to GitHub, then connect the repo to Netlify (publish directory `.`) or enable GitHub Pages.

## Team
A university project for the Linear Algebra course. Group members:

- Abdul Rehman — BS Artificial Intelligence
- Muhammad Saim — BS Artificial Intelligence
- Uzain Ali — BS Artificial Intelligence

## License
MIT
