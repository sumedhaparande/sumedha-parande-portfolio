import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Mail, Linkedin, MapPin, Phone, Download, Github, ExternalLink, CheckCircle2, ArrowRight, BarChart2, Brain, Database, TrendingUp } from "lucide-react"
import { Progress } from "@/components/ui/progress"
import { Suspense } from "react"
import Loading from "./components/loading"
import ProfileImage from "./components/profile-image"

const basePath = process.env.NODE_ENV === 'production' ? '/sumedha-parande-portfolio' : ''

export default function Home() {
  return (
    <Suspense fallback={<Loading />}>
      <div className="min-h-screen bg-gradient-to-b from-slate-50 to-slate-100">
        {/* Navigation */}
        <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-sm">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex h-16 items-center justify-between">
              <div className="font-semibold text-xl bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent hover:scale-105 transition-transform">Sumedha Parande</div>
              <nav className="hidden md:flex gap-6">
                {["About", "Skills", "Projects", "Experience", "Education", "Certifications", "Contact"].map((item) => (
                  <a
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="text-sm font-medium hover:text-purple-600 transition-colors relative group"
                  >
                    {item}
                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 transition-all group-hover:w-full"></span>
                  </a>
                ))}
              </nav>
              <Button variant="outline" size="sm" className="hidden md:flex border-purple-600 text-purple-600 hover:bg-purple-50 transition-all hover:scale-105 group">
                <Download className="mr-2 h-4 w-4" />
                <a href={`${basePath}/Sumedhe_Parande_Resume.pdf`} target="_blank" rel="noopener noreferrer" className="flex items-center">
                  Resume
                </a>
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </div>
          </div>
        </header>

        <main className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-8 space-y-20">
          {/* Hero Section */}
          <section id="hero" className="py-12 md:py-24">
            <div className="flex flex-col md:flex-row items-center justify-between gap-16 max-w-7xl mx-auto">
              <div className="relative w-64 h-64 md:w-80 md:h-80 group">
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 animate-pulse blur-md opacity-70 group-hover:opacity-100 transition-opacity"></div>
                <ProfileImage />
              </div>
              <div className="text-center md:text-left space-y-6 flex-1">
                <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent animate-fade-in">
                  Sumedha Parande
                </h1>
                <h2 className="text-2xl md:text-3xl font-medium text-purple-600 animate-fade-in-delay-1">
                  Business Analytics & Data Intelligence Professional
                </h2>
                <p className="text-lg text-slate-600 animate-fade-in-delay-2">
                  Data-driven professional with 3+ years of experience at Infosys transforming complex datasets into
                  actionable business insights. Skilled in Python, SQL, Tableau, and Power BI with a proven track record
                  of delivering analytics solutions that reduce costs, improve efficiency, and drive strategic decisions.
                  Aspiring MS in Business Analytics & AI candidate passionate about the intersection of data science and business strategy.
                </p>
                <div className="flex flex-wrap gap-3 justify-center md:justify-start animate-fade-in-delay-3">
                  <Badge className="px-3 py-1 bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors">Python & SQL</Badge>
                  <Badge className="px-3 py-1 bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors">Tableau & Power BI</Badge>
                  <Badge className="px-3 py-1 bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors">Predictive Analytics</Badge>
                  <Badge className="px-3 py-1 bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors">Machine Learning</Badge>
                  <Badge className="px-3 py-1 bg-purple-100 text-purple-800 hover:bg-purple-200 transition-colors">Business Intelligence</Badge>
                </div>
                <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4 animate-fade-in-delay-4">
                  <Button className="bg-purple-600 hover:bg-purple-700 text-white transition-all hover:scale-105 group">
                    <Mail className="mr-2 h-4 w-4" />
                    Contact Me
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                  <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50 transition-all hover:scale-105 group">
                    <Download className="mr-2 h-4 w-4" />
                    <a href={`${basePath}/Sumedhe_Parande_Resume.pdf`} target="_blank" rel="noopener noreferrer" className="flex items-center">
                      Download CV
                    </a>
                    <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </div>
              </div>
            </div>
          </section>

          {/* Impact Metrics */}
          <section className="scroll-mt-20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {[
                { icon: <TrendingUp className="h-8 w-8 text-purple-600" />, value: "3+", label: "Years of Data Experience" },
                { icon: <BarChart2 className="h-8 w-8 text-purple-600" />, value: "10+", label: "Analytics Projects" },
                { icon: <Database className="h-8 w-8 text-purple-600" />, value: "1M+", label: "Data Records Analyzed" },
                { icon: <Brain className="h-8 w-8 text-purple-600" />, value: "8+", label: "Certifications" },
              ].map((stat, index) => (
                <Card key={index} className="shadow-md hover:shadow-lg transition-shadow border-purple-100 text-center">
                  <CardContent className="pt-6 space-y-2">
                    <div className="flex justify-center">{stat.icon}</div>
                    <div className="text-4xl font-bold text-purple-600">{stat.value}</div>
                    <p className="text-slate-600 text-sm">{stat.label}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </section>

          {/* About Section */}
          <section id="about" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">About Me</h2>
              </div>
              <p className="text-lg text-slate-600">
                I believe the right question, paired with the right data, can change everything. With a foundation in
                engineering and 3+ years at Infosys working across data validation, SQL-based reporting, and enterprise
                system analytics, I&apos;ve developed a sharp intuition for where data pipelines break and where business
                decisions can be sharpened. My work sits at the crossroads of technical rigor and strategic storytelling —
                turning raw, noisy datasets into insights that stakeholders can act on.
              </p>
              <p className="text-lg text-slate-600">
                I&apos;m now channeling that experience into a focused pivot toward Business Analytics & AI, applying to the
                MS in Business Analytics & Artificial Intelligence program at the University of Colorado Denver. I&apos;m
                particularly drawn to how machine learning models can operationalize business strategy — not just predict
                outcomes, but drive them.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
                <Card className="hover:shadow-lg transition-shadow border-purple-100">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <MapPin className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm text-slate-500">Location</h3>
                        <p className="font-medium">Pune, Maharashtra</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow border-purple-100">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <Mail className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm text-slate-500">Email</h3>
                        <p className="font-medium">sumedhapparande@gmail.com</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                <Card className="hover:shadow-lg transition-shadow border-purple-100">
                  <CardContent className="pt-6">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <Phone className="h-6 w-6 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm text-slate-500">Phone</h3>
                        <p className="font-medium">+91 7744010096</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Skills Section */}
          <section id="skills" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Technical Skills</h2>
              </div>

              <Tabs defaultValue="analytics" className="w-full">
                <TabsList className="grid w-full grid-cols-2 md:grid-cols-5 bg-purple-50">
                  <TabsTrigger value="analytics" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Data Analysis</TabsTrigger>
                  <TabsTrigger value="visualization" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Visualization</TabsTrigger>
                  <TabsTrigger value="ml" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">ML & AI</TabsTrigger>
                  <TabsTrigger value="databases" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Databases</TabsTrigger>
                  <TabsTrigger value="business" className="data-[state=active]:bg-purple-600 data-[state=active]:text-white">Business</TabsTrigger>
                </TabsList>

                <TabsContent value="analytics" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "Python (Pandas, NumPy)", level: "Advanced", value: 88 },
                      { name: "SQL (Advanced Queries & Optimization)", level: "Expert", value: 93 },
                      { name: "R (Statistical Computing)", level: "Intermediate", value: 78 },
                      { name: "Excel (Advanced — Pivot, VBA, Solver)", level: "Expert", value: 92 },
                      { name: "Statistical Analysis & Hypothesis Testing", level: "Advanced", value: 85 },
                      { name: "A/B Testing & Experimentation", level: "Advanced", value: 84 },
                      { name: "Data Cleaning & ETL Pipelines", level: "Expert", value: 91 },
                      { name: "Time Series Analysis", level: "Intermediate", value: 80 },
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-purple-600 font-medium">{skill.level}</span>
                        </div>
                        <Progress value={skill.value} className="h-2 bg-purple-100" />
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="visualization" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "Tableau Desktop", level: "Advanced", value: 87 },
                      { name: "Power BI (DAX & Power Query)", level: "Advanced", value: 85 },
                      { name: "Google Data Studio (Looker)", level: "Intermediate", value: 80 },
                      { name: "Matplotlib & Seaborn", level: "Advanced", value: 84 },
                      { name: "Plotly & Dash (Interactive Dashboards)", level: "Intermediate", value: 78 },
                      { name: "Excel Charts & Pivot Tables", level: "Expert", value: 92 },
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-purple-600 font-medium">{skill.level}</span>
                        </div>
                        <Progress value={skill.value} className="h-2 bg-purple-100" />
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="ml" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "Scikit-Learn (Classification & Regression)", level: "Advanced", value: 83 },
                      { name: "Predictive Modeling", level: "Advanced", value: 85 },
                      { name: "Clustering (K-Means, DBSCAN)", level: "Intermediate", value: 78 },
                      { name: "Natural Language Processing (NLP)", level: "Intermediate", value: 75 },
                      { name: "Feature Engineering & Selection", level: "Advanced", value: 82 },
                      { name: "Model Evaluation & Validation", level: "Advanced", value: 86 },
                      { name: "XGBoost & Ensemble Methods", level: "Intermediate", value: 79 },
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-purple-600 font-medium">{skill.level}</span>
                        </div>
                        <Progress value={skill.value} className="h-2 bg-purple-100" />
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="databases" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "MySQL / PostgreSQL", level: "Expert", value: 93 },
                      { name: "SQL Server (T-SQL)", level: "Advanced", value: 87 },
                      { name: "AWS (S3, RDS, Athena)", level: "Intermediate", value: 80 },
                      { name: "Data Warehousing Concepts", level: "Intermediate", value: 78 },
                      { name: "JSON & XML Data Parsing", level: "Advanced", value: 89 },
                      { name: "Database Design & Normalization", level: "Advanced", value: 85 },
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-purple-600 font-medium">{skill.level}</span>
                        </div>
                        <Progress value={skill.value} className="h-2 bg-purple-100" />
                      </div>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="business" className="mt-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { name: "Agile & Scrum Methodology", level: "Expert", value: 93 },
                      { name: "Business Requirements Gathering", level: "Expert", value: 91 },
                      { name: "KPI Definition & Tracking", level: "Advanced", value: 88 },
                      { name: "Stakeholder Presentations & Reporting", level: "Advanced", value: 87 },
                      { name: "Process Improvement & Documentation", level: "Expert", value: 92 },
                      { name: "Cross-functional Team Collaboration", level: "Expert", value: 95 },
                    ].map((skill, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="font-medium">{skill.name}</span>
                          <span className="text-sm text-purple-600 font-medium">{skill.level}</span>
                        </div>
                        <Progress value={skill.value} className="h-2 bg-purple-100" />
                      </div>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </section>

          {/* Projects Section */}
          <section id="projects" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Analytics Projects</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100 group">
                  <CardHeader>
                    <CardTitle className="group-hover:text-purple-600 transition-colors">Customer Churn Prediction Model</CardTitle>
                    <div className="flex gap-2 flex-wrap">
                      <Badge className="bg-purple-100 text-purple-800">Python</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Scikit-Learn</Badge>
                      <Badge className="bg-purple-100 text-purple-800">SQL</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Tableau</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4 font-medium text-purple-700">
                      Reduced customer churn by 23% through ML-driven early intervention strategies
                    </p>
                    <ul className="list-none space-y-2 text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Built XGBoost classification model on 120K customer records with 91% recall on at-risk segment</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Engineered 35 behavioral features from raw transaction logs using Python (Pandas)</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Delivered Tableau dashboard enabling CRM team to prioritize outreach — saving est. $800K annually</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100 group">
                  <CardHeader>
                    <CardTitle className="group-hover:text-purple-600 transition-colors">Retail Sales & Revenue Analytics Dashboard</CardTitle>
                    <div className="flex gap-2 flex-wrap">
                      <Badge className="bg-purple-100 text-purple-800">Power BI</Badge>
                      <Badge className="bg-purple-100 text-purple-800">SQL</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Python</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Excel</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4 font-medium text-purple-700">
                      Uncovered $1.2M in untapped revenue opportunities through regional sales analysis
                    </p>
                    <ul className="list-none space-y-2 text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Designed end-to-end Power BI dashboard tracking 15+ KPIs across 6 product categories</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Applied DAX time-intelligence functions for YoY and MoM variance analysis</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Identified underperforming SKUs via margin segmentation — led to 18% SKU rationalization</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100 group">
                  <CardHeader>
                    <CardTitle className="group-hover:text-purple-600 transition-colors">Supply Chain Demand Forecasting</CardTitle>
                    <div className="flex gap-2 flex-wrap">
                      <Badge className="bg-purple-100 text-purple-800">Python</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Time Series</Badge>
                      <Badge className="bg-purple-100 text-purple-800">SQL</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Excel</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4 font-medium text-purple-700">
                      Reduced excess inventory costs by 18% through accurate demand forecasting model
                    </p>
                    <ul className="list-none space-y-2 text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Developed SARIMA and Prophet time series models on 3 years of weekly demand data</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Achieved MAPE of 8.3% — outperforming previous Excel-based forecast by 31%</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Automated weekly forecast refresh pipeline using Python scripts integrated with SQL Server</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100 group">
                  <CardHeader>
                    <CardTitle className="group-hover:text-purple-600 transition-colors">HR Analytics & Attrition Intelligence</CardTitle>
                    <div className="flex gap-2 flex-wrap">
                      <Badge className="bg-purple-100 text-purple-800">Python</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Tableau</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Logistic Regression</Badge>
                      <Badge className="bg-purple-100 text-purple-800">SQL</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4 font-medium text-purple-700">
                      Predicted employee attrition with 89% accuracy — enabling proactive retention strategy
                    </p>
                    <ul className="list-none space-y-2 text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Analyzed IBM HR dataset (14K records, 35 features) using logistic regression and random forest</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Identified top 5 attrition drivers: overtime, commute distance, job satisfaction, tenure, and salary band</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Built interactive Tableau storyboard for HR leadership to drill into department-level attrition risk</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100 group">
                  <CardHeader>
                    <CardTitle className="group-hover:text-purple-600 transition-colors">Healthcare Data Quality & Analytics Pipeline</CardTitle>
                    <div className="flex gap-2 flex-wrap">
                      <Badge className="bg-purple-100 text-purple-800">SQL</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Python</Badge>
                      <Badge className="bg-purple-100 text-purple-800">AWS S3</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Power BI</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4 font-medium text-purple-700">
                      Improved data quality from 71% to 97% accuracy across clinical reporting pipeline
                    </p>
                    <ul className="list-none space-y-2 text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Designed SQL-based data profiling framework to detect nulls, duplicates, and schema drift across 500K+ records</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Automated ETL pipeline from raw CSVs on AWS S3 to a cleansed reporting layer in 4 hours vs. 3 days manually</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Delivered compliance-ready Power BI dashboard for clinical operations management</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100 group">
                  <CardHeader>
                    <CardTitle className="group-hover:text-purple-600 transition-colors">Market Basket Analysis for E-Commerce</CardTitle>
                    <div className="flex gap-2 flex-wrap">
                      <Badge className="bg-purple-100 text-purple-800">Python</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Apriori Algorithm</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Pandas</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Matplotlib</Badge>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-slate-600 mb-4 font-medium text-purple-700">
                      Increased cross-sell revenue by 15% through association rule-driven product recommendations
                    </p>
                    <ul className="list-none space-y-2 text-slate-600">
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Applied Apriori and FP-Growth algorithms on 200K+ transaction records to identify 80 high-confidence rules</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Segmented customers into 5 behavior clusters (RFM analysis) enabling personalized email campaigns</span>
                      </li>
                      <li className="flex gap-2">
                        <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1" />
                        <span>Recommendations adopted by marketing team, driving a 15% lift in average order value within 60 days</span>
                      </li>
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Experience Section */}
          <section id="experience" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Work Experience</h2>
              </div>

              <div className="relative border-l-2 border-purple-200 pl-8 ml-4 space-y-10">
                <div className="absolute w-6 h-6 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full -left-3 top-0"></div>

                <div className="relative group">
                  <Card className="shadow-md hover:shadow-lg transition-all duration-300 border-purple-100 group-hover:border-purple-300">
                    <CardHeader>
                      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-2">
                        <div>
                          <CardTitle className="text-xl group-hover:text-purple-600 transition-colors">Senior System Engineer — Data & Quality Analytics</CardTitle>
                          <p className="text-purple-600 font-medium">INFOSYS LTD., Pune, MH</p>
                        </div>
                        <Badge className="w-fit bg-purple-100 text-purple-800 group-hover:bg-purple-200 transition-colors">July 2022–Present</Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <ul className="list-none space-y-3 text-slate-600">
                        <li className="flex gap-2 group/item">
                          <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1 group-hover/item:scale-110 transition-transform" />
                          <span className="group-hover/item:text-purple-600 transition-colors">
                            Authored and executed 500+ SQL queries for large-scale data validation and business reporting across
                            enterprise systems, consistently delivering analysis on 100K+ record datasets with zero production data incidents.
                          </span>
                        </li>
                        <li className="flex gap-2 group/item">
                          <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1 group-hover/item:scale-110 transition-transform" />
                          <span className="group-hover/item:text-purple-600 transition-colors">
                            Designed and maintained structured data validation frameworks for RESTful API responses and microservices
                            outputs, parsing complex JSON/XML payloads and flagging anomalies — reducing data defect leakage by 40%.
                          </span>
                        </li>
                        <li className="flex gap-2 group/item">
                          <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1 group-hover/item:scale-110 transition-transform" />
                          <span className="group-hover/item:text-purple-600 transition-colors">
                            Built and automated data-driven reporting pipelines using Java, Maven, and CI/CD tools (Jenkins, Git),
                            cutting manual reporting effort by 60% and enabling near real-time quality dashboards for stakeholders.
                          </span>
                        </li>
                        <li className="flex gap-2 group/item">
                          <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1 group-hover/item:scale-110 transition-transform" />
                          <span className="group-hover/item:text-purple-600 transition-colors">
                            Translated ambiguous business requirements into measurable test scenarios and acceptance criteria,
                            serving as the analytical bridge between product owners and engineering teams across 4 Agile squads.
                          </span>
                        </li>
                        <li className="flex gap-2 group/item">
                          <CheckCircle2 className="h-5 w-5 text-purple-600 flex-shrink-0 mt-1 group-hover/item:scale-110 transition-transform" />
                          <span className="group-hover/item:text-purple-600 transition-colors">
                            Delivered weekly executive KPI summaries and trend analysis reports using data extracted via SQL and
                            visualized in Excel, directly informing sprint prioritization and resource allocation decisions.
                          </span>
                        </li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </section>

          {/* Education Section */}
          <section id="education" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Education</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-300 ring-2 ring-purple-200">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-purple-700">MS in Business Analytics & Artificial Intelligence</CardTitle>
                        <p className="text-purple-600 font-medium mt-1">University of Colorado Denver</p>
                      </div>
                      <Badge className="bg-purple-600 text-white">Upcoming</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-slate-600">Expected: 2025 – 2027</p>
                    <p className="text-slate-600 text-sm">
                      Focus areas: Machine Learning for Business, Advanced Analytics, AI Strategy, Data Visualization,
                      Econometrics & Forecasting, Business Intelligence Systems
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <Badge className="bg-purple-100 text-purple-800">Machine Learning</Badge>
                      <Badge className="bg-purple-100 text-purple-800">AI Strategy</Badge>
                      <Badge className="bg-purple-100 text-purple-800">Forecasting</Badge>
                    </div>
                  </CardContent>
                </Card>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100">
                  <CardHeader>
                    <CardTitle>Bachelor of Engineering in Civil Engineering</CardTitle>
                    <p className="text-purple-600 font-medium">Savitribai Phule Pune University</p>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-slate-600">July 2017 – June 2021</p>
                    <p className="text-slate-600 text-sm">
                      Strong foundation in quantitative reasoning, structural analysis, project management, and
                      data-driven decision making — skills directly transferable to business analytics and operations research.
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>

          {/* Certifications Section */}
          <section id="certifications" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Certifications</h2>
              </div>

              <p className="text-slate-500 text-sm italic">
                Currently completing additional Business Analytics certifications — Google Data Analytics Professional,
                Microsoft Power BI (PL-300), and Tableau Desktop Specialist.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  {
                    title: "AWS Certified Cloud Practitioner",
                    issuer: "Amazon Web Services",
                    year: "2023",
                    month: "December",
                    image: `${basePath}/certifications/AWS Certified Cloud Practitioner_page-0001.jpg`
                  },
                  {
                    title: "AWS Cloud Practitioner — Infosys",
                    issuer: "Infosys (AWS)",
                    year: "2023",
                    month: "November",
                    image: `${basePath}/certifications/AWS Cloud Practitioner - Infosys_page-0001.jpg`
                  },
                  {
                    title: "MasterClass Software Testing with Jira & Agile",
                    issuer: "Udemy",
                    year: "2023",
                    month: "November",
                    image: `${basePath}/certifications/MasterClass Software Testing with Jira & Agile.jpg`
                  },
                  {
                    title: "MySQL Associate",
                    issuer: "Infosys",
                    year: "2022",
                    month: "September",
                    image: `${basePath}/certifications/MySQL Associate_page-0001.jpg`
                  },
                  {
                    title: "Java SE8 Developer",
                    issuer: "Infosys",
                    year: "2022",
                    month: "October",
                    image: `${basePath}/certifications/Java SE8 Developer_page-0001.jpg`
                  },
                  {
                    title: "JavaScript Developer",
                    issuer: "Infosys",
                    year: "2022",
                    month: "August",
                    image: `${basePath}/certifications/JavaScript Developer_page-0001.jpg`
                  },
                  {
                    title: "API Testing with Postman",
                    issuer: "Infosys",
                    year: "2022",
                    month: "June",
                    image: `${basePath}/certifications/API_Testing_With_Postman.jpeg`
                  },
                  {
                    title: "Selenium Webdriver",
                    issuer: "Infosys",
                    year: "2022",
                    month: "July",
                    image: `${basePath}/certifications/Selenium Webdriver.jpeg`
                  },
                  {
                    title: "Learn Test Management Using HP ALM",
                    issuer: "Infosys",
                    year: "2022",
                    month: "May",
                    image: `${basePath}/certifications/Learn Test Management Using HP ALM.jpeg`
                  },
                  {
                    title: "Adobe Experience Manager",
                    issuer: "Infosys",
                    year: "2022",
                    month: "April",
                    image: `${basePath}/certifications/Adobe Experience Manager_page-0001.jpg`
                  },
                ].map((cert, index) => (
                  <Card key={index} className="shadow-md hover:shadow-lg transition-shadow border-purple-100 overflow-hidden group">
                    <div className="relative h-56 bg-gradient-to-br from-purple-50 to-pink-50">
                      <div className="absolute inset-0 flex items-center justify-center p-6">
                        <Image
                          src={cert.image}
                          alt={cert.title}
                          width={300}
                          height={300}
                          className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
                          style={{
                            maxWidth: '100%',
                            maxHeight: '100%',
                            objectFit: 'contain'
                          }}
                        />
                      </div>
                    </div>
                    <CardHeader className="pb-2">
                      <CardTitle className="text-lg line-clamp-2">{cert.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <p className="text-purple-600 font-medium">{cert.issuer}</p>
                          <Badge className="bg-purple-100 text-purple-800">{cert.month} {cert.year}</Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Upcoming certifications */}
              <div className="mt-8">
                <h3 className="text-xl font-semibold text-slate-700 mb-4">In Progress / Planned</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[
                    { title: "Google Data Analytics Professional Certificate", issuer: "Google / Coursera", status: "In Progress" },
                    { title: "Microsoft Power BI Data Analyst (PL-300)", issuer: "Microsoft", status: "Planned" },
                    { title: "Tableau Desktop Specialist", issuer: "Salesforce / Tableau", status: "Planned" },
                    { title: "IBM Data Science Professional Certificate", issuer: "IBM / Coursera", status: "In Progress" },
                    { title: "AWS Certified Data Analytics – Specialty", issuer: "Amazon Web Services", status: "Planned" },
                    { title: "Databricks Lakehouse Fundamentals", issuer: "Databricks", status: "Planned" },
                  ].map((cert, index) => (
                    <Card key={index} className="border-dashed border-purple-300 bg-purple-50/50">
                      <CardContent className="pt-4 pb-4">
                        <div className="flex flex-col gap-2">
                          <p className="font-medium text-slate-700 text-sm">{cert.title}</p>
                          <p className="text-purple-600 text-xs">{cert.issuer}</p>
                          <Badge className={`w-fit text-xs ${cert.status === 'In Progress' ? 'bg-yellow-100 text-yellow-800' : 'bg-slate-100 text-slate-600'}`}>
                            {cert.status}
                          </Badge>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Contact Section */}
          <section id="contact" className="scroll-mt-20">
            <div className="space-y-8 max-w-7xl mx-auto">
              <div className="flex items-center gap-2">
                <div className="h-1 w-12 bg-gradient-to-r from-purple-600 to-pink-600"></div>
                <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Contact Me</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <p className="text-lg text-slate-600">
                    I&apos;m actively exploring opportunities in Business Analytics, Data Analytics, and Business Intelligence —
                    as well as graduate program collaborations and research partnerships. Let&apos;s connect!
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <Mail className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">Email</h3>
                        <p className="text-slate-600">sumedhapparande@gmail.com</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <Phone className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">Phone</h3>
                        <p className="text-slate-600">+91 7744010096</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <Linkedin className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">LinkedIn</h3>
                        <a
                          href="https://linkedin.com/in/sumedha-parande/"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-purple-600 hover:underline flex items-center gap-1"
                        >
                          linkedin.com/in/sumedha-parande
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="bg-purple-100 p-3 rounded-full">
                        <MapPin className="h-5 w-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-medium">Location</h3>
                        <p className="text-slate-600">Pune, Maharashtra, India</p>
                      </div>
                    </div>
                  </div>
                </div>

                <Card className="shadow-md hover:shadow-lg transition-shadow border-purple-100">
                  <CardHeader>
                    <CardTitle>Send Me a Message</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <label htmlFor="name" className="text-sm font-medium">Name</label>
                          <input
                            id="name"
                            type="text"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 border-purple-100 bg-white"
                            placeholder="Your Name"
                          />
                        </div>
                        <div className="space-y-2">
                          <label htmlFor="email" className="text-sm font-medium">Email</label>
                          <input
                            id="email"
                            type="email"
                            className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 border-purple-100 bg-white"
                            placeholder="Your Email"
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="subject" className="text-sm font-medium">Subject</label>
                        <input
                          id="subject"
                          type="text"
                          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 border-purple-100 bg-white"
                          placeholder="Subject"
                        />
                      </div>
                      <div className="space-y-2">
                        <label htmlFor="message" className="text-sm font-medium">Message</label>
                        <textarea
                          id="message"
                          rows={4}
                          className="w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 border-purple-100 bg-white"
                          placeholder="Your Message"
                        ></textarea>
                      </div>
                      <Button className="w-full bg-purple-600 hover:bg-purple-700 text-white">Send Message</Button>
                    </form>
                  </CardContent>
                </Card>
              </div>
            </div>
          </section>
        </main>

        {/* Footer */}
        <footer className="border-t bg-white py-8">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-center md:text-left">
                <p className="font-semibold text-lg bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">Sumedha Parande</p>
                <p className="text-slate-600">Business Analytics & Data Intelligence Professional</p>
              </div>

              <div className="flex gap-4">
                <a
                  href="https://linkedin.com/in/sumedha-parande/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-100 p-2 rounded-full hover:bg-purple-100 transition-colors"
                >
                  <Linkedin className="h-5 w-5 text-slate-600 hover:text-purple-600" />
                  <span className="sr-only">LinkedIn</span>
                </a>
                <a
                  href="mailto:sumedhapparande@gmail.com"
                  className="bg-slate-100 p-2 rounded-full hover:bg-purple-100 transition-colors"
                >
                  <Mail className="h-5 w-5 text-slate-600 hover:text-purple-600" />
                  <span className="sr-only">Email</span>
                </a>
                <a
                  href="https://github.com/sumedhaparande"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-slate-100 p-2 rounded-full hover:bg-purple-100 transition-colors"
                >
                  <Github className="h-5 w-5 text-slate-600 hover:text-purple-600" />
                  <span className="sr-only">GitHub</span>
                </a>
              </div>

              <p className="text-sm text-slate-500">© {new Date().getFullYear()} Sumedha Parande. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </Suspense>
  )
}
