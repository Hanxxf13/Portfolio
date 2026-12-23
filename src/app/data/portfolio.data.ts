// All the text of the portfolio is here. Edit this file to change content.

export const PROFILE = {
  name: `Mohammed Haneef M A`,
  firstName: `Haneef`,
  roles: [`AI/ML Engineer in training`, `Python Developer`, `BTech CSE (AI/ML) Student`],
  intro: `Final-year AI/ML engineering student in Bengaluru, building my skills in machine learning one project at a time.`,
  about: [
    `I am a 7th semester BTech CSE (AI/ML) student at Alliance University, Bengaluru, graduating in 2027.`,
    `I work with Python and Scikit-learn, and I am currently working on a PII redaction project.`,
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
  resume: ``,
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
    title: `PII Redaction`,
    type: `Privacy / Data`,
    status: `In progress`,
    text: `A design project that removes personally identifiable information to keep private data safe.`,
    tags: [] as string[],
    link: ``,
  },
  {
    title: `Bengaluru House Price Prediction`,
    type: `Regression`,
    status: `Mini project`,
    text: `Predicting house prices from Bengaluru housing data from Kaggle, built for the AutoML subject.`,
    tags: [`Regression`, `Kaggle data`, `AutoML`],
    link: ``,
  },
  {
    title: `Gadget Store`,
    type: `Web Design`,
    status: `Design assignment`,
    text: `A responsive e-commerce site for gadgets with product, cart and checkout pages, designed from a Figma file.`,
    tags: [`HTML`, `CSS`, `Figma`],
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
