// All the text of the portfolio is here. Edit this file to change content.

export const PROFILE = {
  name: `Mohammed Haneef M A`,
  firstName: `Haneef`,
  roles: [`AI/ML Engineer in training`, `Python Developer`, `BTech CSE (AI/ML) Student`],
  intro: `Final-year AI/ML engineering student in Bengaluru. I build practical projects in machine learning and web development, and I am working on protecting private data with PII redaction.`,
  about: [
    `I am a 7th semester BTech CSE (AI/ML) student at Alliance University, Bengaluru, graduating in 2027.`,
    `I work with Python and Scikit-learn, and I have frontend training in Angular, React and Bootstrap. I like turning what I study into working projects, from house price prediction to e-commerce web pages.`,
    `Right now I am designing a PII redaction solution that removes personal information so that private data stays safe.`,
  ],
  stats: [
    { value: `7.67`, label: `CGPA` },
    { value: `2027`, label: `Graduating` },
    { value: `9`, label: `Certifications` },
  ],
  email: `haneefmohmmed13@gmail.com`,
  phone: ``, // Optional tel: link, e.g. `+919353732851`
  whatsapp: `919353732851`, // Digits only for wa.me
  github: `https://github.com/Hanxxf13`,
  linkedin: ``,
  resume: `Mohammed_Haneef_Resume.pdf`,
};

export const SKILLS = [
  { layer: `Frontend`, items: [`HTML`, `CSS`, `JavaScript`, `React`, `Bootstrap`] },
  { layer: `Languages`, items: [`Python`] },
  { layer: `Data & ML`, items: [`NumPy`, `Pandas`, `Scikit-learn`] },
  { layer: `Core`, items: [`DSA`] },
  { layer: `Tools`, items: [`GitHub`, `VS Code`, `Google Colab`, `Netlify`] },
];

export const PROJECTS = [
  {
    title: `AI Recruitment Platform`,
    type: `Web App`,
    status: `Project`,
    text: `Candidate and HR portals with Google sign-in and keyword-based resume fit scoring.`,
    tags: [`Python`, `FastAPI`, `Streamlit`, `SQLAlchemy`],
    link: ``,
  },
  {
    title: `Quantum Random Number Generator`,
    type: `Quantum Computing`,
    status: `Project`,
    text: `Random bits generated from simulated quantum circuits and checked with statistical tests.`,
    tags: [`Python`, `Qiskit`, `SciPy`],
    link: ``,
  },
  {
    title: `Amphitrite`,
    type: `Marine Plastic Monitoring`,
    status: `Prototype`,
    text: `A web prototype that forecasts plastic drift and classifies debris using simulated data.`,
    tags: [`Python`, `Flask`],
    link: ``,
  },
  {
    title: `Deep Learning Lab Work`,
    type: `Deep Learning`,
    status: `Lab work`,
    text: `LSTM, transfer learning and object detection exercises, plus a CNN stock price case study.`,
    tags: [`TensorFlow`, `YOLOv8`],
    link: ``,
  },
  {
    title: `PII Redaction`,
    type: `Privacy / Data`,
    status: `In progress`,
    text: `Designing a solution that removes personally identifiable information to keep private data safe.`,
    tags: [],
    link: ``,
  },
  {
    title: `Bengaluru House Price Prediction`,
    type: `Regression`,
    status: `Mini project`,
    text: `Predicted house prices with regression using Bengaluru housing data from Kaggle.`,
    tags: [`Regression`, `Kaggle data`, `AutoML`],
    link: ``,
  },
  {
    title: `Gadget Store`,
    type: `E-commerce`,
    status: `Project`,
    text: `A responsive e-commerce site with search, compare, wishlist, cart and checkout pages.`,
    tags: [`React`, `React Router`, `CSS`, `Figma`],
    link: ``,
  },
  {
    title: `Personal Portfolio Website`,
    type: `Web`,
    status: `In progress`,
    text: `A component-based portfolio with sections for skills, projects, education and certifications.`,
    tags: [`Angular`, `TypeScript`, `CSS`],
    link: ``,
  },
];

export const EDUCATION = [
  { year: `2027`, title: `BTech CSE (AI/ML)`, place: `Alliance University, Bengaluru`, score: `CGPA 7.67` },
  { year: `2022`, title: `12th (PU)`, place: `St Anne's PU College, Virajpet`, score: `67.67%` },
  { year: `2020`, title: `10th`, place: `Iqrah Public School, Siddapura`, score: `80.16%` },
];

export const CERTIFICATIONS = [
  { name: "Python for Data Science", by: "Coursera 2025" },
  { name: "Probability & Statistics for ML & Data Science", by: "Coursera 2025" },
  { name: "Microsoft Azure AI-900", by: "Microsoft 2025" },
  { name: "Introduction to Database Management System", by: "NPTEL 2025" },
  { name: "Introduction to Hardware and Operating Systems", by: "Coursera 2025" },
  { name: "Operating Systems: Overview, Administration and Security", by: "Coursera 2025" },
  { name: "Programming in C++: A Hands-on Introduction", by: "Coursera 2024" },
  { name: "Object-Oriented C++: Inheritance and Encapsulation", by: "Coursera 2024" },
  { name: "Ordered Data Structures", by: "Coursera 2024" },
];
