// Synthetic sample data for the Job Command Center showcase.
// Companies are fictional. Links point to example.com. No real applicant data.
(function (root) {
  const profile = {
    headline: 'Sample profile: Salesforce and AI builder',
    about: 'A fictional candidate profile used only to show how postings are scored.',
  };

  // Keyword groups and weights used by the demo scorer. Illustrative only.
  const scoring = {
    minScore: 30,
    groups: [
      { label: 'Salesforce platform', weight: 18, terms: ['salesforce', 'sfdc'] },
      { label: 'Agentforce / AI agents', weight: 22, terms: ['agentforce', 'ai agent', 'agents'] },
      { label: 'Data 360 / data platform', weight: 18, terms: ['data 360', 'data cloud', 'data platform'] },
      { label: 'Apex / LWC development', weight: 12, terms: ['apex', 'lwc', 'lightning'] },
      { label: 'Architecture', weight: 10, terms: ['architect', 'architecture'] },
      { label: 'Integrations / APIs', weight: 8, terms: ['integration', 'api', 'mulesoft'] },
      { label: 'Python / automation', weight: 6, terms: ['python', 'automation'] },
      { label: 'CPQ / Revenue Cloud', weight: 6, terms: ['cpq', 'revenue cloud'] },
    ],
    remoteBonus: 6,
    requireAny: ['salesforce', 'agentforce', 'sfdc', 'data 360', 'data cloud'],
    excludeTitle: ['account executive', 'sales development', 'recruiter', 'intern', 'marketing manager'],
  };

  const sources = [
    { id: 'greenhouse:sample', name: 'Sample Greenhouse boards', type: 'greenhouse', status: 'ok', everyHours: 1 },
    { id: 'lever:sample', name: 'Sample Lever boards', type: 'lever', status: 'ok', everyHours: 1 },
    { id: 'ashby:sample', name: 'Sample Ashby boards', type: 'ashby', status: 'ok', everyHours: 1 },
    { id: 'workday:sample', name: 'Sample Workday sites', type: 'workday', status: 'ok', everyHours: 1 },
    { id: 'remotive:sample', name: 'Sample remote board', type: 'remotive', status: 'cached', everyHours: 6 },
    { id: 'aggregator:sample', name: 'Sample aggregator (key not set)', type: 'aggregator', status: 'skipped', everyHours: 1 },
  ];

  // Raw postings as a fetcher would return them, before scoring and filtering.
  const rawPostings = [
    { id: 'p01', title: 'Senior Salesforce Architect, Agentforce', company: 'Northwind Cloud Partners', location: 'Remote - United States', remote: true, salary: '$160K - $190K', daysAgo: 1, source: 'greenhouse:sample', text: 'Lead Agentforce and Data 360 architecture, Apex and LWC development, and API integrations.' },
    { id: 'p02', title: 'Agentforce Technical Builder', company: 'Blue Harbor Consulting', location: 'Austin, TX (Hybrid)', remote: false, salary: '$140K - $170K', daysAgo: 2, source: 'lever:sample', text: 'Hands-on builder of AI agents on Salesforce with Data Cloud and Python automation.' },
    { id: 'p03', title: 'Salesforce Developer (Data Cloud)', company: 'Cedar Ridge Systems', location: 'Remote - United States', remote: true, salary: '$120K - $145K', daysAgo: 3, source: 'ashby:sample', text: 'Build Data Cloud pipelines, Apex services and Lightning components.' },
    { id: 'p04', title: 'Forward Deployed Engineer, AI Agents', company: 'Lumen Forge', location: 'Remote - United States', remote: true, salary: '$170K - $210K', daysAgo: 0, source: 'workday:sample', text: 'Deploy Agentforce agents with customers; Salesforce, integrations, Python.' },
    { id: 'p05', title: 'Salesforce CPQ Solution Architect', company: 'Harbor & Pine', location: 'Dallas, TX', remote: false, salary: '$150K - $175K', daysAgo: 5, source: 'greenhouse:sample', text: 'Design CPQ and Revenue Cloud solutions on Salesforce with integrations.' },
    { id: 'p06', title: 'Account Executive, Salesforce', company: 'Northwind Cloud Partners', location: 'Remote - United States', remote: true, salary: '', daysAgo: 2, source: 'greenhouse:sample', text: 'Sell Salesforce products to enterprise accounts.' },
    { id: 'p07', title: 'Salesforce Administrator', company: 'Maple Street Labs', location: 'Remote - Canada', remote: true, salary: '', daysAgo: 4, source: 'remotive:sample', text: 'Administer Salesforce org, reports and dashboards.' },
    { id: 'p08', title: 'Data Platform Engineer', company: 'Quartz Analytics', location: 'Remote - United States', remote: true, salary: '$130K - $150K', daysAgo: 6, source: 'lever:sample', text: 'Build data platform pipelines with Python and Spark.' },
    { id: 'p09', title: 'Lead Salesforce Developer, Agentforce', company: 'Silverline Digital', location: 'Remote - United States', remote: true, salary: '$150K - $180K', daysAgo: 1, source: 'ashby:sample', text: 'Lead Apex and LWC development for Agentforce agents and Data 360.' },
    { id: 'p10', title: 'Salesforce Integration Architect', company: 'Orchard Tech', location: 'Chicago, IL', remote: false, salary: '$145K - $165K', daysAgo: 8, source: 'workday:sample', text: 'Own Salesforce integration architecture with MuleSoft APIs.' },
    { id: 'p11', title: 'Agentforce Intern', company: 'Blue Harbor Consulting', location: 'Remote - United States', remote: true, salary: '', daysAgo: 3, source: 'lever:sample', text: 'Internship supporting Agentforce demos.' },
    { id: 'p12', title: 'Salesforce Business Analyst', company: 'Cedar Ridge Systems', location: 'Remote - United States', remote: true, salary: '$95K - $115K', daysAgo: 12, source: 'greenhouse:sample', text: 'Gather requirements for Salesforce projects.' },
    { id: 'p13', title: 'Principal Architect, Agentforce and Data 360', company: 'Lumen Forge', location: 'Remote - United States', remote: true, salary: '$190K - $230K', daysAgo: 0, source: 'workday:sample', text: 'Principal architect for Agentforce, Data 360, Apex, integrations and architecture governance.' },
    { id: 'p14', title: 'Marketing Manager, Salesforce Ecosystem', company: 'Orchard Tech', location: 'Remote - United States', remote: true, salary: '', daysAgo: 7, source: 'remotive:sample', text: 'Marketing for Salesforce partner ecosystem.' },
  ];

  // Sample pipeline cards (fictional applications).
  const pipeline = [
    { id: 'k1', title: 'Senior Salesforce Architect, Agentforce', company: 'Northwind Cloud Partners', status: 'Interview', match: 92, followUpInDays: 1, notes: 'Sample note: prepare architecture walkthrough.' },
    { id: 'k2', title: 'Agentforce Technical Builder', company: 'Blue Harbor Consulting', status: 'Recruiter Screen', match: 84, followUpInDays: 4, notes: 'Sample note: recruiter call done.' },
    { id: 'k3', title: 'Lead Salesforce Developer, Agentforce', company: 'Silverline Digital', status: 'Applied', match: 88, followUpInDays: 6, notes: '' },
    { id: 'k4', title: 'Salesforce CPQ Solution Architect', company: 'Harbor & Pine', status: 'Saved', match: 70, followUpInDays: null, notes: '' },
    { id: 'k5', title: 'Salesforce Integration Architect', company: 'Orchard Tech', status: 'Offer', match: 74, followUpInDays: null, notes: 'Sample note: reviewing offer.' },
    { id: 'k6', title: 'Salesforce Business Analyst', company: 'Cedar Ridge Systems', status: 'Rejected', match: 40, followUpInDays: null, notes: '' },
  ];

  const api = { profile, scoring, sources, rawPostings, pipeline, stages: ['Saved', 'Applied', 'Recruiter Screen', 'Interview', 'Offer', 'Rejected'] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.JSData = api;
})(typeof window !== 'undefined' ? window : globalThis);
