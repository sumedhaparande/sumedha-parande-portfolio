"use client"

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"

const skillCategories = {
  analytics: {
    label: "Data Analysis",
    skills: [
      { name: "Python (Pandas, NumPy)", level: "Advanced", value: 88 },
      { name: "SQL — Advanced Queries & Optimization", level: "Expert", value: 93 },
      { name: "R — Statistical Computing", level: "Intermediate", value: 78 },
      { name: "Excel — Pivot, VBA, Solver", level: "Expert", value: 92 },
      { name: "Statistical Analysis & Hypothesis Testing", level: "Advanced", value: 85 },
      { name: "A/B Testing & Experimentation", level: "Advanced", value: 84 },
      { name: "Data Cleaning & ETL Pipelines", level: "Expert", value: 91 },
      { name: "Time Series Analysis", level: "Intermediate", value: 80 },
    ],
  },
  visualization: {
    label: "Visualization",
    skills: [
      { name: "Tableau Desktop", level: "Advanced", value: 87 },
      { name: "Power BI — DAX & Power Query", level: "Advanced", value: 85 },
      { name: "Google Looker Studio", level: "Intermediate", value: 80 },
      { name: "Matplotlib & Seaborn", level: "Advanced", value: 84 },
      { name: "Plotly & Dash — Interactive Dashboards", level: "Intermediate", value: 78 },
      { name: "Excel Charts & Pivot Tables", level: "Expert", value: 92 },
    ],
  },
  ml: {
    label: "ML & AI",
    skills: [
      { name: "Scikit-Learn — Classification & Regression", level: "Advanced", value: 83 },
      { name: "Predictive Modeling", level: "Advanced", value: 85 },
      { name: "Clustering — K-Means, DBSCAN", level: "Intermediate", value: 78 },
      { name: "Natural Language Processing (NLP)", level: "Intermediate", value: 75 },
      { name: "Feature Engineering & Selection", level: "Advanced", value: 82 },
      { name: "Model Evaluation & Validation", level: "Advanced", value: 86 },
      { name: "XGBoost & Ensemble Methods", level: "Intermediate", value: 79 },
    ],
  },
  databases: {
    label: "Databases",
    skills: [
      { name: "MySQL / PostgreSQL", level: "Expert", value: 93 },
      { name: "SQL Server — T-SQL", level: "Advanced", value: 87 },
      { name: "AWS — S3, RDS, Athena", level: "Intermediate", value: 80 },
      { name: "Data Warehousing Concepts", level: "Intermediate", value: 78 },
      { name: "JSON & XML Data Parsing", level: "Advanced", value: 89 },
      { name: "Database Design & Normalization", level: "Advanced", value: 85 },
    ],
  },
  business: {
    label: "Business",
    skills: [
      { name: "Agile & Scrum Methodology", level: "Expert", value: 93 },
      { name: "Business Requirements Gathering", level: "Expert", value: 91 },
      { name: "KPI Definition & Tracking", level: "Advanced", value: 88 },
      { name: "Stakeholder Reporting & Presentations", level: "Advanced", value: 87 },
      { name: "Process Improvement & Documentation", level: "Expert", value: 92 },
      { name: "Cross-functional Team Collaboration", level: "Expert", value: 95 },
    ],
  },
}

export default function SkillsTabs() {
  return (
    <Tabs defaultValue="analytics" className="w-full">
      <TabsList className="flex flex-wrap h-auto w-full gap-1 bg-purple-50 dark:bg-slate-800 p-1 rounded-xl mb-2">
        {Object.entries(skillCategories).map(([key, cat]) => (
          <TabsTrigger
            key={key}
            value={key}
            className="flex-1 min-w-[100px] rounded-lg text-sm font-medium text-slate-600 dark:text-slate-400
              data-[state=active]:bg-purple-600 data-[state=active]:text-white data-[state=active]:shadow-sm
              hover:text-purple-700 dark:hover:text-purple-300 transition-all"
          >
            {cat.label}
          </TabsTrigger>
        ))}
      </TabsList>

      {Object.entries(skillCategories).map(([key, cat]) => (
        <TabsContent key={key} value={key} className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {cat.skills.map((skill, index) => (
              <div key={index} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="font-medium text-slate-700 dark:text-slate-200 text-sm">{skill.name}</span>
                  <span className="text-xs text-purple-600 dark:text-purple-400 font-semibold bg-purple-50 dark:bg-purple-900/30 px-2 py-0.5 rounded-full">
                    {skill.level}
                  </span>
                </div>
                <Progress value={skill.value} className="h-2 bg-purple-100 dark:bg-slate-700" />
              </div>
            ))}
          </div>
        </TabsContent>
      ))}
    </Tabs>
  )
}
