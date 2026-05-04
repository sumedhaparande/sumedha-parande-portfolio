import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Mail, Linkedin, MapPin, Phone, Download, Github, ExternalLink, CheckCircle2, ArrowRight, BarChart2, Brain, Database, TrendingUp } from "lucide-react"
import { Suspense } from "react"
import Loading from "./components/loading"
import ProfileImage from "./components/profile-image"
import ThemeToggle from "./components/theme-toggle"
import SkillsTabs from "./components/skills-tabs"

const basePath = process.env.NODE_ENV === 'production' ? '/sumedha-parande-portfolio' : ''
const resumePath = `${basePath}/Sumedha_Parande_Resume_Generic.pdf`

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100 dark:from-slate-950 dark:to-slate-900 transition-colors duration-300">

        {/* Navigation */}
        <header className="sticky top-0 z-50 w-full border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex h-16 items-center justify-between">
              <div className="font-bold text-xl bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                Sumedha Parande
              </div>
              <nav className="hidden md:flex gap-6">
                {["About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-purple-600 dark:hover:text-purple-400 transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full rounded-full"></span>
                  </a>
                ))}
              </nav>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Button variant="outline" size="sm" className="hidden md:flex border-purple-600 text-purple-600 hover:bg-purple-50 dark:hover:bg-purple-900/20 dark:border-purple-500 dark:text-purple-400 transition-all hover:scale-105 group">
                  <Download className="mr-2 h-4 w-4" />
                  <a href={resumePath} target="_blank" rel="noopener noreferrer">
                    Resume
                  </a>
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 space-y-24">

          {/* Hero */}
          <section id="hero" className="py-16 md:py-24">
            <div className="flex flex-col md:flex-row items-center justify-between gap-16 max-w-7xl mx-auto">
              <div className="relative w-56 h-56 md:w-72 md:h-72 flex-shrink-0 group">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse blur-xl opacity-40 group-hover:opacity-70 transition-opacity"></div>
                <ProfileImage />
              </div>
              <div className="text-center md:text-left space-y-5 flex-1">
                <div className="space-y-2">
                  <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent animate-fade-in">
                    Sumedha Parande
                  </h1>
                  <h2 className="text-xl md:text-2xl font-semibold text-slate-700 dark:text-slate-200 animate-fade-in-delay-1">
                    Business Analytics & Data Intelligence Professional
                  </h2>
                  <p className="text-sm font-medium text-purple-600 dark:text-purple-400 flex items-center gap-1.5 justify-center md:justify-start animate-fade-in-delay-1">
                    <MapPin className="h-4 w-4" />
                    Denver, Colorado, United States
                  </p>
                </div>
                <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed animate-fade-in-delay-2 max-w-2xl">
                  Data-driven professional with 3+ years at Infosys transforming complex datasets into actionable business
                  insights. Skilled in Python, SQL, Tableau, and Power BI — with a track record of cutting costs, improving
                  operational efficiency, and enabling strategic decisions through analytics. Currently pursuing an MS in
                  Business Analytics & AI at the University of Colorado Denver.
                </p>
                <div className="flex flex-wrap gap-2 justify-center md:justify-start animate-fade-in-delay-3">
                  {["Python & SQL", "Tableau & Power BI", "Predictive Analytics", "Machine Learning", "Business Intelligence"].map(tag => (
                    <Badge key={tag} className="px-3 py-1 bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border-0 font-medium">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start pt-2 animate-fade-in-delay-4">
                  <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white transition-all hover:scale-105 shadow-md shadow-purple-200 dark:shadow-purple-900/30 group">
                    <a href="#contact">
                      <Mail className="mr-2 h-4 w-4" />
                      Contact Me
                      <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </a>
                  </Button>
                  <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 dark:border-purple-500 dark:text-purple-400 dark:hover:bg-purple-900/20 transition-all hover:scale-105 group">
                    <Download className="mr-2 h-4 w-4" />
                    <a href={resumePath} target="_blank" rel="noopener noreferrer" className="flex items-center">
                      Download Resume
                    </a>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Impact metrics */}
          <section>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-7xl mx-auto">
              {[
                { icon: <TrendingUp className="h-7 w-7 text-purple-600 dark:text-purple-400" />, value: "3+", label: "Years of Data Experience" },
                { icon: <BarChart2 className="h-7 w-7 text-purple-600 dark:text-purple-400" />, value: "10+", label: "Analytics Projects" },
                { icon: <Database className="h-7 w-7 text-purple-600 dark:text-purple-400" />, value: "1M+", label: "Data Records Analyzed" },
                { icon: <Brain className="h-7 w-7 text-purple-600 dark:text-purple-400" />, value: "8+", label: "Certifications" },
              ].map((stat, i) => (
                <Card key={i} className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-all text-center">
                  <CardContent className="pt-6 pb-5 space-y-2">
                    <div className="flex justify-center">{stat.icon}</div>
                    <div className="text-4xl font-extrabold text-purple-600 dark:text-purple-400">{stat.value}</div>
                    <p className="text-slate-500 dark:text-slate-400 text-sm">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* About */}
          <section id="about" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>About Me</SectionHeading>
              <div className="grid md:grid-cols-2 gap-8 items-start">
                <div className="space-y-4">
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    I believe the right question, paired with the right data, can change everything. With a foundation in
                    engineering and 3+ years at Infosys working across SQL-based data reporting, ETL pipelines, and
                    enterprise system analytics, I&apos;ve developed a sharp intuition for where data breaks and where
                    business decisions can be sharpened.
                  </p>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    My work sits at the crossroads of technical rigor and strategic storytelling — turning raw, noisy
                    datasets into insights that stakeholders can act on immediately. I&apos;m now channeling that experience
                    into a focused pivot toward Business Analytics & AI at the University of Colorado Denver, where I&apos;m
                    particularly drawn to how machine learning models can operationalize business strategy.
                  </p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  {[
                    { icon: <MapPin className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "Location", value: "Denver, Colorado, United States" },
                    { icon: <Mail className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "Email", value: "sumedhapparande@gmail.com" },
                    { icon: <Phone className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "Phone", value: "+91 7744010096" },
                  ].map(({ icon, label, value }) => (
                    <Card key={label} className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
                      <CardContent className="py-4">
                        <div className="flex items-center gap-4">
                          <div className="bg-purple-100 dark:bg-purple-900/40 p-2.5 rounded-full flex-shrink-0">{icon}</div>
                          <div>
                            <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{label}</p>
                            <p className="font-medium text-slate-700 dark:text-slate-200 text-sm">{value}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Skills */}
          <section id="skills" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>Technical Skills</SectionHeading>
              <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-2xl p-6 shadow-sm">
                <SkillsTabs />
              </div>
            </div>
          </section>

          {/* Projects */}
          <section id="projects" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>Analytics Projects</SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    title: "Customer Churn Prediction Model",
                    impact: "Reduced customer churn by 23% — est. $800K savings",
                    tags: ["Python", "XGBoost", "SQL", "Tableau"],
                    bullets: [
                      "Built classification model on 120K records with 91% recall on at-risk customers",
                      "Engineered 35 behavioral features from raw transaction logs using Pandas",
                      "Delivered Tableau dashboard enabling CRM team to prioritize outreach in real time",
                    ],
                  },
                  {
                    title: "Retail Sales & Revenue Analytics Dashboard",
                    impact: "Uncovered $1.2M in untapped revenue opportunities",
                    tags: ["Power BI", "DAX", "SQL", "Python"],
                    bullets: [
                      "Designed end-to-end Power BI dashboard tracking 15+ KPIs across 6 product categories",
                      "Applied DAX time-intelligence functions for YoY and MoM variance analysis",
                      "Margin segmentation identified underperforming SKUs — drove 18% SKU rationalization",
                    ],
                  },
                  {
                    title: "Supply Chain Demand Forecasting",
                    impact: "Reduced excess inventory costs by 18%",
                    tags: ["Python", "SARIMA", "Prophet", "SQL Server"],
                    bullets: [
                      "Developed SARIMA & Prophet time-series models on 3 years of weekly demand data",
                      "Achieved MAPE of 8.3% — outperforming prior Excel-based forecast by 31%",
                      "Automated weekly refresh pipeline with Python + SQL Server integration",
                    ],
                  },
                  {
                    title: "HR Attrition Intelligence",
                    impact: "Predicted employee attrition with 89% accuracy",
                    tags: ["Python", "Logistic Regression", "Tableau", "SQL"],
                    bullets: [
                      "Analyzed IBM HR dataset (14K records, 35 features) using random forest & logistic regression",
                      "Surfaced top 5 attrition drivers: overtime, commute, satisfaction, tenure, salary band",
                      "Built Tableau storyboard for HR leadership drill-down by department & role",
                    ],
                  },
                  {
                    title: "Healthcare Data Quality Pipeline",
                    impact: "Improved data accuracy from 71% to 97%",
                    tags: ["SQL", "Python", "AWS S3", "Power BI"],
                    bullets: [
                      "SQL-based data profiling across 500K+ clinical records — detected nulls, dupes, schema drift",
                      "Automated ETL from AWS S3 to cleansed reporting layer in 4 hrs vs. 3 days manually",
                      "Delivered compliance-ready Power BI dashboard for clinical operations leadership",
                    ],
                  },
                  {
                    title: "Market Basket Analysis — E-Commerce",
                    impact: "Drove 15% lift in average order value within 60 days",
                    tags: ["Python", "Apriori", "RFM Analysis", "Matplotlib"],
                    bullets: [
                      "Applied Apriori & FP-Growth on 200K+ transactions to surface 80 high-confidence rules",
                      "RFM segmentation split customers into 5 clusters enabling personalized campaigns",
                      "Recommendations adopted by marketing team — directly measurable revenue attribution",
                    ],
                  },
                ].map((project, i) => (
                  <Card key={i} className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-lg dark:hover:shadow-slate-900/50 transition-all duration-300 group">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-lg text-slate-800 dark:text-slate-100 group-hover:text-purple-600 dark:group-hover:text-purple-400 transition-colors">
                        {project.title}
                      </CardTitle>
                      <p className="text-sm font-semibold text-purple-600 dark:text-purple-400 mt-1">
                        {project.impact}
                      </p>
                      <div className="flex gap-2 flex-wrap pt-1">
                        {project.tags.map(tag => (
                          <Badge key={tag} className="bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border-0 text-xs font-medium">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2">
                        {project.bullets.map((b, j) => (
                          <li key={j} className="flex gap-2 text-sm text-slate-600 dark:text-slate-400">
                            <CheckCircle2 className="h-4 w-4 text-purple-500 flex-shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </section>

          {/* Experience */}
          <section id="experience" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>Work Experience</SectionHeading>
              <div className="relative border-l-2 border-purple-200 dark:border-purple-800 pl-8 ml-4">
                <div className="absolute w-5 h-5 bg-gradient-to-r from-purple-600 to-pink-500 rounded-full -left-2.5 top-0 shadow-md shadow-purple-300 dark:shadow-purple-900"></div>
                <Card className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm hover:shadow-md transition-all">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-3">
                      <div>
                        <CardTitle className="text-xl text-slate-800 dark:text-slate-100">
                          Senior System Engineer — Data & Quality Analytics
                        </CardTitle>
                        <p className="text-purple-600 dark:text-purple-400 font-semibold mt-1">Infosys Ltd. · Pune, India</p>
                      </div>
                      <Badge className="w-fit bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border-0 font-medium whitespace-nowrap">
                        Jul 2022 – Present
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {[
                        "Authored and executed 500+ SQL queries for large-scale data validation and business reporting across enterprise systems, consistently analyzing 100K+ record datasets with zero production data incidents.",
                        "Designed structured data validation frameworks for RESTful API responses and microservices outputs — parsing JSON/XML payloads and flagging anomalies — reducing data defect leakage to production by 40%.",
                        "Built and automated data-driven reporting pipelines using Java, Maven, and CI/CD tools (Jenkins, Git), cutting manual reporting effort by 60% and enabling near real-time quality dashboards for stakeholders.",
                        "Served as the analytical bridge between product owners and engineering across 4 Agile squads — translating ambiguous business requirements into measurable acceptance criteria and data-driven test strategies.",
                        "Delivered weekly executive KPI summaries and trend analysis reports via SQL-extracted data visualized in Excel, directly informing sprint prioritization and resource allocation decisions.",
                      ].map((point, i) => (
                        <li key={i} className="flex gap-3 text-sm text-slate-600 dark:text-slate-400">
                          <CheckCircle2 className="h-4 w-4 text-purple-500 flex-shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Education */}
          <section id="education" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>Education</SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="border-2 border-purple-300 dark:border-purple-700 bg-white dark:bg-slate-800 shadow-md relative overflow-hidden">
                  <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-purple-600 to-pink-500"></div>
                  <CardHeader>
                    <div className="flex justify-between items-start gap-2">
                      <div>
                        <CardTitle className="text-lg text-slate-800 dark:text-slate-100">
                          MS in Business Analytics & Artificial Intelligence
                        </CardTitle>
                        <p className="text-purple-600 dark:text-purple-400 font-semibold mt-1">University of Colorado Denver</p>
                      </div>
                      <Badge className="bg-purple-600 text-white border-0 whitespace-nowrap text-xs">Attending</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500 dark:text-slate-400">2025 – 2027</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Coursework: Machine Learning for Business, Advanced Analytics, AI Strategy, Data Visualization,
                      Econometrics & Forecasting, Business Intelligence Systems
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      {["Machine Learning", "AI Strategy", "Forecasting", "BI Systems"].map(tag => (
                        <Badge key={tag} className="bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border-0 text-xs">
                          {tag}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:shadow-md transition-shadow">
                  <CardHeader>
                    <CardTitle className="text-lg text-slate-800 dark:text-slate-100">
                      Bachelor of Engineering — Civil Engineering
                    </CardTitle>
                    <p className="text-purple-600 dark:text-purple-400 font-semibold mt-1">Savitribai Phule Pune University</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-sm text-slate-500 dark:text-slate-400">Jul 2017 – Jun 2021</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400">
                      Strong foundation in quantitative reasoning, structural analysis, project management, and
                      data-driven decision making — skills directly transferable to business analytics.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Certifications */}
          <section id="certifications" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>Certifications</SectionHeading>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {[
                  { title: "AWS Certified Cloud Practitioner", issuer: "Amazon Web Services", month: "December", year: "2023", image: `${basePath}/certifications/AWS Certified Cloud Practitioner_page-0001.jpg` },
                  { title: "AWS Cloud Practitioner — Infosys", issuer: "Infosys (AWS)", month: "November", year: "2023", image: `${basePath}/certifications/AWS Cloud Practitioner - Infosys_page-0001.jpg` },
                  { title: "MasterClass: Software Testing with Jira & Agile", issuer: "Udemy", month: "November", year: "2023", image: `${basePath}/certifications/MasterClass Software Testing with Jira & Agile.jpg` },
                  { title: "MySQL Associate", issuer: "Infosys", month: "September", year: "2022", image: `${basePath}/certifications/MySQL Associate_page-0001.jpg` },
                  { title: "Java SE8 Developer", issuer: "Infosys", month: "October", year: "2022", image: `${basePath}/certifications/Java SE8 Developer_page-0001.jpg` },
                  { title: "JavaScript Developer", issuer: "Infosys", month: "August", year: "2022", image: `${basePath}/certifications/JavaScript Developer_page-0001.jpg` },
                  { title: "API Testing with Postman", issuer: "Infosys", month: "June", year: "2022", image: `${basePath}/certifications/API_Testing_With_Postman.jpeg` },
                  { title: "Selenium Webdriver", issuer: "Infosys", month: "July", year: "2022", image: `${basePath}/certifications/Selenium Webdriver.jpeg` },
                  { title: "Learn Test Management Using HP ALM", issuer: "Infosys", month: "May", year: "2022", image: `${basePath}/certifications/Learn Test Management Using HP ALM.jpeg` },
                  { title: "Adobe Experience Manager", issuer: "Infosys", month: "April", year: "2022", image: `${basePath}/certifications/Adobe Experience Manager_page-0001.jpg` },
                ].map((cert, i) => (
                  <Card key={i} className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 overflow-hidden hover:shadow-lg transition-all duration-300 group">
                    <div className="relative h-48 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-slate-700 dark:to-slate-800 p-4 flex items-center justify-center">
                      <Image
                        src={cert.image}
                        alt={cert.title}
                        width={280}
                        height={200}
                        className="object-contain max-h-40 w-auto transition-transform duration-300 group-hover:scale-105"
                        style={{ maxWidth: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <CardHeader className="pb-2 pt-4">
                      <CardTitle className="text-base leading-snug text-slate-800 dark:text-slate-100 line-clamp-2">{cert.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-0">
                      <div className="flex justify-between items-center">
                        <p className="text-sm font-medium text-purple-600 dark:text-purple-400">{cert.issuer}</p>
                        <Badge className="bg-purple-100 dark:bg-purple-900/40 text-purple-800 dark:text-purple-300 border-0 text-xs">
                          {cert.month} {cert.year}
                        </Badge>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* In-progress */}
              <div>
                <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-4">In Progress & Planned</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { title: "Google Data Analytics Professional Certificate", issuer: "Google / Coursera", status: "In Progress" },
                    { title: "IBM Data Science Professional Certificate", issuer: "IBM / Coursera", status: "In Progress" },
                    { title: "Microsoft Power BI Data Analyst (PL-300)", issuer: "Microsoft", status: "Planned" },
                    { title: "Tableau Desktop Specialist", issuer: "Salesforce / Tableau", status: "Planned" },
                    { title: "AWS Certified Data Analytics – Specialty", issuer: "Amazon Web Services", status: "Planned" },
                    { title: "Databricks Lakehouse Fundamentals", issuer: "Databricks", status: "Planned" },
                  ].map((cert, i) => (
                    <div key={i} className="border border-dashed border-purple-300 dark:border-purple-700/60 bg-purple-50/60 dark:bg-slate-800/60 rounded-xl p-4 space-y-2">
                      <p className="font-medium text-slate-700 dark:text-slate-200 text-sm leading-snug">{cert.title}</p>
                      <p className="text-purple-600 dark:text-purple-400 text-xs">{cert.issuer}</p>
                      <Badge className={`w-fit text-xs border-0 ${cert.status === 'In Progress' ? 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400' : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400'}`}>
                        {cert.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section id="contact" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <SectionHeading>Contact Me</SectionHeading>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    I&apos;m actively exploring opportunities in Business Analytics, Data Analytics, and Business Intelligence —
                    as well as graduate research collaborations. If you&apos;re hiring for data-driven roles or would like to
                    connect, I&apos;d love to hear from you.
                  </p>
                  <div className="space-y-4">
                    {[
                      { icon: <Mail className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "Email", content: "sumedhapparande@gmail.com", href: "mailto:sumedhapparande@gmail.com" },
                      { icon: <Phone className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "Phone", content: "+91 7744010096", href: "tel:+917744010096" },
                      { icon: <Linkedin className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "LinkedIn", content: "linkedin.com/in/sumedha-parande", href: "https://linkedin.com/in/sumedha-parande/" },
                      { icon: <MapPin className="h-5 w-5 text-purple-600 dark:text-purple-400" />, label: "Location", content: "Denver, Colorado, United States", href: null },
                    ].map(({ icon, label, content, href }) => (
                      <div key={label} className="flex items-center gap-4">
                        <div className="bg-purple-100 dark:bg-purple-900/40 p-2.5 rounded-full flex-shrink-0">{icon}</div>
                        <div>
                          <p className="text-xs font-medium text-slate-400 dark:text-slate-500">{label}</p>
                          {href ? (
                            <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                              className="text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-purple-600 dark:hover:text-purple-400 transition-colors flex items-center gap-1">
                              {content}
                              {href.startsWith('http') && <ExternalLink className="h-3 w-3" />}
                            </a>
                          ) : (
                            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{content}</p>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <Card className="border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm">
                  <CardHeader className="pb-4">
                    <CardTitle className="text-slate-800 dark:text-slate-100">Send a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        {["Name", "Email"].map(field => (
                          <div key={field} className="space-y-1.5">
                            <label className="text-sm font-medium text-slate-700 dark:text-slate-300">{field}</label>
                            <input
                              type={field === "Email" ? "email" : "text"}
                              placeholder={`Your ${field}`}
                              className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                            />
                          </div>
                        ))}
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Subject</label>
                        <input
                          type="text"
                          placeholder="Subject"
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                        <textarea
                          rows={4}
                          placeholder="Your message..."
                          className="w-full px-3 py-2 text-sm rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition resize-none"
                        />
                      </div>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-medium">
                        Send Message
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-8 mt-16">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <p className="font-bold text-lg bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
                  Sumedha Parande
                </p>
                <p className="text-sm text-slate-500 dark:text-slate-500">Business Analytics & Data Intelligence Professional</p>
              </div>
              <div className="flex gap-3">
                {[
                  { href: "https://linkedin.com/in/sumedha-parande/", icon: <Linkedin className="h-5 w-5" />, label: "LinkedIn" },
                  { href: "mailto:sumedhapparande@gmail.com", icon: <Mail className="h-5 w-5" />, label: "Email" },
                  { href: "https://github.com/sumedhaparande", icon: <Github className="h-5 w-5" />, label: "GitHub" },
                ].map(({ href, icon, label }) => (
                  <a key={label} href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer"
                    className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 hover:bg-purple-100 dark:hover:bg-purple-900/40 hover:text-purple-600 dark:hover:text-purple-400 transition-colors">
                    {icon}
                    <span className="sr-only">{label}</span>
                  </a>
                ))}
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-600">
                © {new Date().getFullYear()} Sumedha Parande. All rights reserved.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </Suspense>
  )
}

function SectionHeading({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <div className="h-1 w-10 rounded-full bg-gradient-to-r from-purple-600 to-pink-500"></div>
      <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">
        {children}
      </h2>
    </div>
  )
}
