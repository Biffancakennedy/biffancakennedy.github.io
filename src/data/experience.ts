type Role = {
  title: string
  organization: string
  program?: string
  period?: string
  current?: boolean
  summary: string
  details: string[]
  capabilities: string[]
}

export const experience: Role[] = [
  {
    title: 'Growth Operations Analyst', organization: 'Rata.id',
    program: 'Growth Operations — Data Analyst', period: 'Aug 2026 – Present', current: true,
    summary: 'Build operational dashboards and reporting workflows for growth, retention, and day-to-day performance.',
    details: ['Track performance and customer trends with operational dashboards and trackers.', 'Automate recurring reports in Google Sheets and Google Apps Script, and reconcile data across sources.', 'Work with stakeholders to define reporting requirements and improve data quality and access.'],
    capabilities: ['Growth analytics', 'Retention', 'Reporting automation'],
  },
  {
    title: 'Student Development Coordinator (SDC)', organization: 'RevoU',
    program: 'RevoU NEXT — Data Analytics', current: true,
    summary: 'Mentor Data Analytics students through project development and career preparation.',
    details: ['Coach students one-on-one on career goals, job searches, and the presentation of analytical work.', 'Review ATS-friendly CVs and portfolios and run mock interviews.', 'Guide projects from problem definition through analysis and data storytelling.'],
    capabilities: ['Mentoring', 'Career coaching', 'Data storytelling'],
  },
  {
    title: 'Team Leader, Data Analytics', organization: 'RevoU', period: 'Started Jun 2025',
    summary: 'Guided 15+ participants through hands-on business analytics projects.',
    details: ['Trained participants in Excel, SQL, Python, Tableau, and Power BI.', 'Developed and maintained dashboards and data pipelines, and gave participants feedback on data preparation and interpretation.'],
    capabilities: ['Team leadership', 'Data visualization', 'Analytical coaching'],
  },
  {
    title: 'Data Analyst', organization: 'MPM Group', program: 'MPM Rent · Revenue Management', period: 'Oct 2024 – May 2025',
    summary: 'Supported vehicle pricing, costing validation, and operational reporting for MPM Rent.',
    details: ['Analyzed cost structures for 80+ vehicle types, built 50+ custom pricing templates, and verified 200+ costing entries.', 'Reviewed 30+ tender documents and delivered reporting on customer segments, pricing changes, and internal rate of return.', 'Maintained 4,000+ vehicle disposal records in Tableau and supported calculator and tender training across eight branches.'],
    capabilities: ['Pricing analysis', 'Tableau', 'Data validation'],
  },
  {
    title: 'Data Analytics Associate', organization: 'RevoU × Telkom Indonesia', program: 'Virtual internship project', period: 'Jan 2024 – May 2024',
    summary: 'Analyzed B2B marketplace performance and customer retention from more than 400,000 records.',
    details: ['Extracted and transformed records in BigQuery and built Tableau reporting.', 'Used K-means and RFM metrics to segment customers and cohort analysis to study retention.', 'Designed and ran cohort-based voucher experiments to evaluate retention and revenue metrics. Presented recommendations for future campaigns.'],
    capabilities: ['BigQuery', 'RFM segmentation', 'Cohort analysis'],
  },
  {
    title: 'Project-Based Virtual Intern, Big Data Analytics', organization: 'Kimia Farma × Rakamin Academy', period: 'Aug 2023 – Sep 2023',
    summary: 'Used BigQuery to design a data mart and built a Looker Studio dashboard for sales monitoring.',
    details: ['Prepared base and aggregate reporting tables with SQL.', 'Built a reporting dashboard for the Salicyl sales case.'],
    capabilities: ['BigQuery', 'Looker Studio', 'Data modeling'],
  },
  {
    title: 'Research Assistant', organization: 'Universitas Negeri Malang', period: 'Mar 2019 – Aug 2023',
    summary: 'Combined field data, statistical analysis, and GIS for human geography research.',
    details: ['Co-led a field team of 10 and helped gather data from more than 400 respondents.', 'Built a research database with 2,000+ entries and contributed analytical outputs to published research.'],
    capabilities: ['Excel', 'R', 'QGIS'],
  },
  {
    title: 'Data Administrator Intern', organization: 'Dinas Kependudukan dan Pencatatan Sipil Kota Malang', period: 'Aug 2021 – Sep 2021',
    summary: 'Processed and verified more than 100 records per day to support accurate operational reporting.',
    details: [],
    capabilities: ['Data validation', 'Record management'],
  },
]
