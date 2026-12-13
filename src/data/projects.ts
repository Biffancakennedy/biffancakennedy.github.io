export type ProjectImage = { src: string; alt: string; width: number; height: number; caption: string }
type Project = {
  slug: string
  title: string
  category: string
  type: string
  date: string
  description: string
  tools: string[]
  icon: 'pipeline' | 'market' | 'retention' | 'segments' | 'shopping' | 'brands' | 'games' | 'report'
  sections: { title: string; text: string; items?: string[] }[]
  steps?: string[]
  images?: ProjectImage[]
  repository?: string
  decks?: { label: string; url: string }[]
}

const taxiRepo = 'https://github.com/Biffancakennedy/nyc-taxi-airflow-dbt'
function driveDeck(id: string, label = 'Project deck (PDF)') {
  return { label, url: 'https://drive.google.com/file/d/' + id + '/view' }
}

export const projects: Project[] = [
  {
    slug: 'nyc-taxi-elt', title: 'NYC Taxi Automated ELT Pipeline', category: 'Data Engineering', type: 'Personal project', date: 'August 2026', icon: 'pipeline',
    description: 'An automated pipeline that turns public NYC Yellow Taxi trip records into tested data models and a Power BI report.',
    tools: ['Apache Airflow', 'PostgreSQL', 'dbt', 'Docker', 'Python', 'Power BI'],
    steps: ['NYC TLC parquet', 'Airflow ingestion', 'PostgreSQL raw', 'dbt staging', 'dbt intermediate', 'dbt marts', 'dbt tests', 'Power BI'],
    sections: [
      { title: 'Source and objective', text: 'The NYC Taxi and Limousine Commission publishes Yellow Taxi trip records as parquet files. This project creates a repeatable path from those source files to a reporting model. The Power BI output covers January 2025.' },
      { title: 'Orchestration and modeling', text: 'Airflow orchestrates ingestion into PostgreSQL. dbt transformations are organized into staging, intermediate, and mart layers so raw source data and reporting tables can evolve separately.' },
      { title: 'Quality checks and analytics', text: 'The pipeline runs dbt data quality tests before making analytics-ready tables available for reporting. The final dashboard explores fare revenue, trip demand, and payment behavior.' },
    ],
    images: [
      { src: '/projects/taxi-dashboard.webp', alt: 'Power BI dashboard summarizing January 2025 Yellow Taxi trips, revenue, demand, and payments', width: 1992, height: 1152, caption: 'Power BI report for January 2025 Yellow Taxi trips' },
      { src: '/projects/taxi-demand.webp', alt: 'Hourly NYC Yellow Taxi trip demand, fare revenue, trip duration and distance', width: 1992, height: 1152, caption: 'Power BI demand and pickup-hour analysis' },
      { src: '/projects/taxi-payment.webp', alt: 'NYC Yellow Taxi trip share, revenue and tip metrics by payment method', width: 1992, height: 1152, caption: 'Power BI payment-method analysis' },
      { src: '/projects/taxi-airflow.webp', alt: 'Apache Airflow run details showing successful ingestion, dbt transformations, and tests', width: 1600, height: 703, caption: 'Successful Airflow run for the full ELT workflow' },
    ],
    repository: taxiRepo,
    decks: [{ label: 'Power BI dashboard (PDF)', url: 'https://raw.githubusercontent.com/Biffancakennedy/nyc-taxi-airflow-dbt/main/docs/nyc_taxi_dashboard.pdf' }],
  },
  {
    slug: 'ecommerce-revenue-leakage', title: 'E-Commerce Revenue Leakage Analysis', category: 'Data Analytics', type: 'Public dataset case study', date: '2026', icon: 'retention',
    description: 'A transaction-reversal analysis that identifies where targeted review could reduce revenue leakage.',
    tools: ['Python', 'Tableau', 'Spreadsheets', 'Exploratory analysis'],
    sections: [
      { title: 'Analysis scope', text: 'I used an open e-commerce dataset to examine the distribution of revenue leakage and compare high-impact reversals with typical transactions.' },
      { title: 'Findings', text: 'In the dataset, the highest-impact 1% of transactions accounted for 74.6% of identified leakage. High-value transactions and bulk cancellations were prominent among the records reviewed.' },
      { title: 'Proposed controls', text: 'I proposed prioritizing the highest-impact transactions for review, adding approval for high-value reversals, and flagging unusual reversals automatically.' },
    ],
  },
  {
    slug: 'restaurant-delivery-expansion', title: 'Restaurant Delivery Expansion Dashboard', category: 'Business Intelligence', type: 'Location intelligence case study', date: '2026', icon: 'market',
    description: 'A Power BI dashboard for assessing which cities offer the strongest opportunities for restaurant delivery expansion.',
    tools: ['Power BI', 'Spreadsheets', 'Location intelligence'],
    sections: [
      { title: 'Expansion question', text: 'I built the dashboard to help compare cities where a delivery service could expand. The analysis brings demand and operational measures into the same decision.' },
      { title: 'Dashboard approach', text: 'I compared demand hotspots, delivery duration, and cancellation risk across cities. The dashboard also includes an expansion opportunity score to help prioritize locations for further review.' },
    ],
    decks: [{ label: 'Location intelligence dashboard (PDF)', url: 'https://super-site-assets.s3.eu-central-003.backblazeb2.com/eb8de649-5cc9-41a2-8843-02b4a73170b1/files/fe82cdba-e1f2-40a1-ab10-a5d438ce2a9b/restaurant_delivery_expansion__location_intelligence_dashboard.pdf' }],
  },
  {
    slug: 'b2b-marketplace-analytics', title: 'B2B Marketplace & Retention Analytics', category: 'Data Analytics', type: 'Virtual internship project', date: 'January – May 2024', icon: 'market',
    description: 'Performance reporting, customer segmentation, and voucher experiment design for a B2B e-commerce marketplace.',
    tools: ['BigQuery', 'SQL', 'Python', 'Tableau', 'RFM'],
    sections: [
      { title: 'Business questions', text: 'The project explored marketplace performance, differences between customer groups, and how customer retention could be monitored over time.' },
      { title: 'Performance monitoring', text: 'I extracted and transformed more than 400,000 records in BigQuery and built Tableau reporting to compare marketplace performance across periods.' },
      { title: 'Buyer and seller segmentation', text: 'I applied K-means to recency, frequency, and monetary value measures. Elbow and silhouette checks supported three segments each for buyers and sellers, which informed targeted marketing recommendations.' },
      { title: 'Retention and voucher experiments', text: 'I used cohorts to compare repeat activity, customer lifetime value, and average revenue per user. I also designed and ran cohort-based voucher experiments to evaluate retention and revenue metrics.' },
    ],
    decks: [
      driveDeck('1lPrAcc5P8zlehcntGqiTP5hgJBiirAb3', 'Sales monitoring deck (PDF)'),
      driveDeck('1RKtr6c37cDFf6p_0Il7_NaIgtY3bxloS', 'Customer segmentation deck (PDF)'),
      driveDeck('1uFgGClHqooqEUML0zFUHfuKMYsjVyWiy', 'Customer retention deck (PDF)'),
    ],
  },
  {
    slug: 'bank-customer-churn', title: 'Bank Customer Churn Analysis', category: 'Data Analytics', type: 'RevoU capstone', date: 'September 2023 – January 2024', icon: 'retention',
    description: 'Exploratory analysis and customer segmentation to prioritize retention outreach in a banking case study.',
    tools: ['Python', 'K-means', 'Tableau'],
    sections: [
      { title: 'Business problem', text: 'The case centered on customer attrition and how a bank might focus its retention efforts. The proposed six-month target was a churn rate of 15%.' },
      { title: 'Methodology', text: 'I cleaned the data, explored churn across customer attributes, and used K-means to group customers with comparable characteristics.' },
      { title: 'Findings and recommendations', text: 'Churn in the dataset was 20.25%. The analysis identified four customer groups. I used the segment profiles to prioritize retention recommendations and built a Tableau dashboard. The capstone earned 95/100.' },
    ],
    decks: [driveDeck('1sWUCe9qf0DJMyl4xzZwe8ZD1z5bFUmcw')],
  },
  {
    slug: 'customer-spending-segmentation', title: 'Credit Card Customer Segmentation', category: 'Data Analytics', type: 'RevoU coursework', date: 'September 2023 – January 2024', icon: 'segments',
    description: 'A Python clustering study of credit-card spending patterns for more targeted partner offers.',
    tools: ['Python', 'K-means', 'Segmentation'],
    sections: [
      { title: 'Context', text: 'In this training case, a bank and its retail partner wanted to target promotions using observed cardholder purchase patterns.' },
      { title: 'Approach and output', text: 'After cleaning and exploring spending data, I used K-means to identify three customer segments. I compared the segments and proposed which groups to prioritize and how to target them.' },
    ],
    decks: [driveDeck('13kjaVjOD_EdlAQpN6AB1B0WdbIBba-t3')],
  },
  {
    slug: 'seasonal-shopping-trends', title: 'Seasonal Customer Shopping Trends', category: 'Data Analytics', type: 'RevoU NEXT individual exploration project', date: '2024', icon: 'shopping',
    description: 'A seasonal purchasing analysis for a B2C fashion case, with a dashboard and prioritized recommendations.',
    tools: ['Python', 'K-means', 'Tableau'],
    sections: [
      { title: 'Seasonality and purchasing behavior', text: 'I cleaned customer purchase data in Python and used K-means to group customers by purchase behavior. Clothing accounted for 44.73% of sales and spring led the four seasons with 25.61% of sales. The analysis also showed a 7.06% decline from fall to summer.' },
      { title: 'Dashboard and recommendations', text: 'I built a Tableau dashboard and proposed stocking more of the most popular clothing options, tailoring campaigns to customer groups, and timing promotions around seasonal demand.' },
    ],
    decks: [driveDeck('1qFxP_lKkKiFe57WW5UEk1vOI8WH8eSKj')],
  },
  {
    slug: 'brand-marketing-priorities', title: 'Brand Marketing Priorities', category: 'Data Analytics', type: 'RevoU coursework', date: 'September 2023 – January 2024', icon: 'brands',
    description: 'A spreadsheet analysis comparing customer spending across three e-commerce brands.',
    tools: ['Spreadsheets', 'Correlation', 'Regression'],
    sections: [
      { title: 'Decision and scope', text: 'The case asked which of three brands to prioritize in marketing. I used purchase records from the final three months of 2022.' },
      { title: 'Analysis', text: 'I cleaned and compared purchase data, then used correlation and regression to examine the variables behind the brand comparison. Cellina represented 38.45% of spending in the analysis.' },
    ],
    decks: [driveDeck('1nqUzfTqSoncH65XW-yAB6L44ClrIPo6M')],
  },
  {
    slug: 'steam-executive-dashboard', title: 'Steam Games Executive Dashboard', category: 'Business Intelligence', type: 'RevoU coursework', date: 'September 2023 – January 2024', icon: 'games',
    description: 'An executive dashboard designed to make gaming business performance easier to monitor.',
    tools: ['Tableau', 'Calculated fields', 'Performance metrics'],
    sections: [
      { title: 'Reporting objective', text: 'The project framed a gaming-market performance review around business goals and senior stakeholders’ need to track progress.' },
      { title: 'Dashboard design', text: 'I created calculated fields and organized the reporting views to help executives compare performance and recognize patterns.' },
    ],
  },
  {
    slug: 'kimia-farma-sales-dashboard', title: 'Salicyl Sales Dashboard', category: 'Business Intelligence', type: 'Virtual internship project', date: 'August – September 2023', icon: 'report',
    description: 'A Looker Studio sales dashboard backed by a SQL data mart built for a Kimia Farma program assessment.',
    tools: ['BigQuery', 'SQL', 'Looker Studio'],
    sections: [
      { title: 'Data mart design', text: 'I used SQL to design base and aggregate tables for Salicyl sales reporting. The aggregate layer supplied the data for the dashboard.' },
      { title: 'Reporting output', text: 'I built a sales dashboard in Looker Studio to present trends from the reporting tables and shared it as the program’s final task.' },
    ],
    decks: [driveDeck('1gB9DMtwKFs-Q2REghmyJTytQkg9Adlnq')],
  },
  {
    slug: 'krucil-settlement-map', title: '3D Settlement Map of Krucil Village', category: 'Geospatial Analysis', type: 'Research map', date: '2022', icon: 'report',
    description: 'A three-dimensional map showing how settlements in Krucil Village follow the river through the landscape.',
    tools: ['QGIS', 'ArcGIS', 'Blender'],
    sections: [
      { title: 'Mapping purpose', text: 'I created a 3D visualization of settlement patterns in Krucil Village, Probolinggo, East Java. The map shows how the built-up area relates to the river and surrounding terrain.' },
      { title: 'Observed pattern', text: 'The map shows settlements arranged in a linear pattern along the river. The map is listed as a registered copyright in the original portfolio.' },
    ],
  },
]

export function projectPath(slug: string) {
  return '/projects/' + slug + '/'
}
