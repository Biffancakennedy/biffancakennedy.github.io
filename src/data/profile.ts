export const profile = {
  name: 'Biffanca Allya Kenedy',
  headline: 'Data Analyst | Growth Operations Analyst',
  location: 'Jakarta, Indonesia',
  url: 'https://biffancakennedy.github.io',
  linkedin: 'https://www.linkedin.com/in/biffanca-allya/',
  github: 'https://github.com/Biffancakennedy',
  email: '',
  resume: '',
  introduction: 'I build dashboards and automated reporting that help teams understand performance, spot changes in customer behavior, and decide where to act.',
  about: [
    'At Rata.id, I work in Growth Operations, bringing data from multiple sources together to monitor performance and customer retention. I build dashboards and automate recurring reports so teams can spend more time investigating what changed.',
    'My earlier work spans vehicle pricing at MPM Group, customer analytics for a B2B marketplace, and statistical and spatial research. At RevoU, I help Data Analytics students frame business questions, explain their findings, and prepare for careers in data.',
  ],
}

export const achievements = [
  { value: '400K+', label: 'B2B records processed', context: 'RevoU × Telkom Indonesia' },
  { value: '80+', label: 'Vehicle cost structures analyzed', context: 'MPM Group' },
  { value: '50+', label: 'Pricing calculator templates built', context: 'MPM Group' },
  { value: '15+', label: 'Analytics participants mentored', context: 'RevoU' },
]

export const skills = [
  { title: 'Data Analytics', items: ['Data cleaning', 'Exploratory analysis', 'Regression', 'Clustering', 'Cohort analysis', 'A/B testing', 'Customer segmentation', 'Descriptive statistics'] },
  { title: 'Programming & Databases', items: ['SQL', 'BigQuery', 'MySQL', 'PostgreSQL', 'Python', 'Pandas', 'NumPy', 'R'] },
  { title: 'Business Intelligence', items: ['Tableau', 'Power BI', 'Looker Studio', 'Dashboard development', 'Data storytelling'] },
  { title: 'Spreadsheet Automation', items: ['Microsoft Excel', 'Google Sheets', 'Google Apps Script', 'Data reconciliation'] },
  { title: 'Data Engineering', items: ['Apache Airflow', 'dbt', 'Docker', 'ELT', 'Data modeling', 'Data quality testing'] },
  { title: 'Research & Collaboration', items: ['QGIS', 'ArcGIS', 'Spatial analysis', 'Stakeholder collaboration', 'Leadership', 'Mentoring'] },
]

export const education = [
  { institution: 'RevoU', title: 'Full-Stack Data Analytics', date: 'Sep 2023 – Jan 2024', score: '94.2 / 100', description: 'Applied statistics, BigQuery SQL, Python, Tableau, and Power BI to end-to-end business analysis projects.' },
  { institution: 'Universitas Negeri Malang', title: 'Bachelor of Science in Geography', date: 'Aug 2018 – Dec 2022', score: 'GPA 3.50 / 4.00', description: 'Studied quantitative and spatial research methods. Used logistic regression in R to investigate factors influencing fertility for my thesis.' },
]

type Credential = { title: string; issuer: string; date?: string; url?: string }
export const certifications: Credential[] = [
  { title: 'Certificate of Excellence — Full-Stack Data Analytics', issuer: 'RevoU', date: 'Jun 2024' },
  { title: 'Certificate of Achievements — Full-Stack Data Analytics', issuer: 'RevoU' },
  { title: 'English Speaking Course — Intermediate Level', issuer: 'Jago Bahasa' },
  { title: 'Certificate of Competencies — Big Data Analytics Virtual Internship', issuer: 'Kimia Farma', date: 'Aug 2023' },
  { title: 'Certificate of Completion — The Data Analyst Course', issuer: 'Udemy', date: 'May 2023' },
]
