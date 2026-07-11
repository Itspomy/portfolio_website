# Personal Portfolio Website

A modern, responsive portfolio website showcasing personal information, projects, resume, and skills.

## Features

- **Hero Section**: Eye-catching introduction with call-to-action buttons
- **About Me**: Detailed personal information and background
- **Projects**: Showcase of personal projects with descriptions and tech stacks
- **Resume**: Work experience, education, and downloadable resume
- **Skills**: Visual representation of technical skills with progress bars
- **Contact**: Functional contact form with validation

## Design

- Modern gradient background with glassmorphism effects
- Responsive design that works on all devices
- Smooth animations and hover effects
- Clean, professional layout inspired by modern portfolio designs

## Technologies Used

- HTML5
- CSS3 (with modern features like CSS Grid, Flexbox, and backdrop-filter)
- JavaScript (form validation and interactions)

## File Structure

```
portfoliowebsite/
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── js/
│   ├── utils.js        # Shared DOM/render helpers
│   ├── data.js         # Projects and skills content
│   └── app.js          # Rendering + contact form logic
├── README.md           # This file
└── assets/
    └── profile.jpg     # Profile image
```

## How to View

1. Open `index.html` in your web browser
2. Or serve locally: `python -m http.server 8080` and visit `http://localhost:8080`

## Customization

- Replace `assets/profile.jpg` with your own photo
- Update the content in `index.html` with your personal information
- Modify colors and styles in `styles.css`
- Add your own projects, skills, and resume details

## Notes

- The contact form uses client-side validation only (no backend)
- Resume download link is placeholder - replace with actual resume file
- Project links are placeholders - update with actual project URLs

Enjoy your new portfolio!
