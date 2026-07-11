// Content data rendered into the page. Keeping this separate from markup
// avoids repeating near-identical card/skill blocks in index.html.

const projects = [
  {
    title: "Beauty House Appointment Management System",
    image:
      "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=1200&q=80",
    description:
      "A full-featured appointment management website for a women's beauty house. Users can book, reschedule, and manage appointments online. The system includes an admin dashboard for staff to manage bookings, send notifications, and track customer history. Built with React, TypeScript, and Tailwind CSS for a seamless and modern user experience.",
    tech: ["React", "TypeScript", "Tailwind CSS"],
    link: "https://github.com/lA12-coder/Beauty-House",
  },
  {
    title: "Fitness Website",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80",
    description:
      "A modern fitness and gym website designed to promote a fitness business and attract new members. Features include class schedules, trainer profiles, membership management, and a blog for health tips. Built with React.js and Tailwind CSS, the site is fully responsive and optimized for performance.",
    tech: ["React.js", "Tailwind CSS"],
    link: "#",
  },
  {
    title: "GeezGeeks Tech Solution",
    image:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=80",
    description:
      "A professional website for GeezGeeks, an Ethiopian tech startup. The site showcases the company's services, portfolio, and team, and includes a contact form for business inquiries. Built with Next.js, Tailwind CSS, Node.js, and PostgreSQL, it demonstrates full-stack development and modern design.",
    tech: ["Next.js", "Tailwind CSS", "Node.js", "PostgreSQL"],
    link: "#",
  },
];

const skills = [
  { name: "HTML/CSS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Node.js", level: 75 },
  { name: "UI/UX Design", level: 70 },
  { name: "Git", level: 85 },
];

window.projects = projects;
window.skills = skills;
