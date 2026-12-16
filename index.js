
const express = require('express')

const app = express()

const dashboard = `
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">

<title>Node1 | DevOps GitOps Dashboard</title>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

:root {
  --bg: #080d19;
  --panel: #111a2b;
  --border: #25334a;
  --text: #e5edf9;
  --muted: #91a1b8;
  --blue: #38bdf8;
  --green: #4ade80;
  --purple: #a78bfa;
}

body {
  font-family: Arial, sans-serif;
  background: var(--bg);
  color: var(--text);
  min-height: 100vh;
  padding: 30px 18px;
}

.container {
  max-width: 1150px;
  margin: auto;
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
  margin-bottom: 28px;
  animation: fadeDown .7s ease;
}

.logo {
  font-size: 23px;
  font-weight: 800;
  letter-spacing: 1px;
}

.logo span {
  color: var(--blue);
}

.live {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--green);
  background: #10291f;
  border: 1px solid #236342;
  border-radius: 30px;
  padding: 10px 15px;
  font-size: 12px;
}

.dot {
  width: 9px;
  height: 9px;
  background: var(--green);
  border-radius: 50%;
  animation: pulse 1.5s infinite;
}

.hero {
  padding: 35px;
  border-radius: 18px;
  border: 1px solid #25466b;
  background: linear-gradient(120deg, #142b4c, #111827 75%);
  margin-bottom: 25px;
  position: relative;
  overflow: hidden;
  animation: fadeUp .8s ease;
}

.hero:after {
  content: "🚀";
  position: absolute;
  right: 45px;
  top: 35px;
  font-size: 75px;
  opacity: .18;
  animation: float 3s ease-in-out infinite;
}

.eyebrow {
  color: var(--blue);
  font-size: 11px;
  font-weight: bold;
  letter-spacing: 3px;
  margin-bottom: 14px;
}

h1 {
  font-size: clamp(29px, 5vw, 43px);
  margin-bottom: 13px;
}

.hero p {
  max-width: 700px;
  color: #b6c7dc;
  line-height: 1.8;
  font-size: 14px;
}

.hero-status {
  margin-top: 23px;
  color: var(--green);
  font-size: 13px;
  font-weight: bold;
}

.section-heading {
  margin: 30px 0 17px;
  font-size: 17px;
  letter-spacing: .5px;
}

.section-heading span {
  color: var(--blue);
}

.pipeline {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 15px;
}

.step, .metric-card, .tech-card {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 21px;
  transition: .3s ease;
  animation: fadeUp .8s ease both;
}

.step:hover, .metric-card:hover, .tech-card:hover {
  transform: translateY(-5px);
  border-color: var(--blue);
  box-shadow: 0 10px 30px #0005;
}

.step-icon {
  font-size: 27px;
  margin-bottom: 14px;
}

.step-number {
  color: var(--blue);
  font-size: 10px;
  font-weight: bold;
  letter-spacing: 2px;
  margin-bottom: 9px;
}

.step h3 {
  font-size: 15px;
  margin-bottom: 9px;
}

.step p {
  color: var(--muted);
  font-size: 12px;
  line-height: 1.7;
}

.step-status {
  display: inline-block;
  margin-top: 15px;
  font-size: 10px;
  color: var(--green);
  background: #123323;
  padding: 6px 9px;
  border-radius: 20px;
}

.metrics {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 14px;
}

.metric-card h3 {
  color: var(--muted);
  font-size: 11px;
  letter-spacing: 1px;
  margin-bottom: 15px;
}

.metric {
  font-size: 29px;
  font-weight: bold;
  color: var(--blue);
  margin-bottom: 7px;
}

.metric-card p {
  color: var(--muted);
  font-size: 11px;
}

.tech-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 12px;
}

.tech-card {
  text-align: center;
  padding: 19px 10px;
}

.tech-icon {
  font-size: 27px;
  margin-bottom: 9px;
}

.tech-card h3 {
  font-size: 12px;
}

.tech-card p {
  color: var(--muted);
  font-size: 10px;
  margin-top: 6px;
}

.info {
  background: var(--panel);
  border: 1px solid var(--border);
  border-radius: 13px;
  padding: 22px;
  margin-top: 24px;
}

.info h3 {
  margin-bottom: 14px;
  font-size: 15px;
}

.info p {
  color: var(--muted);
  font-size: 12px;
  line-height: 2;
}

.info strong {
  color: var(--text);
}

.footer {
  text-align: center;
  margin-top: 35px;
  color: #64748b;
  font-size: 11px;
  line-height: 2;
}

@keyframes pulse {
  0%, 100% { opacity: 1; box-shadow: 0 0 0 0 #4ade8055; }
  50% { opacity: .5; box-shadow: 0 0 0 7px #4ade8000; }
}

@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-12px); }
}

@keyframes fadeUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

@keyframes fadeDown {
  from { opacity: 0; transform: translateY(-15px); }
  to { opacity: 1; transform: translateY(0); }
}

@media(max-width: 850px) {
  .pipeline { grid-template-columns: repeat(2, 1fr); }
  .metrics { grid-template-columns: repeat(2, 1fr); }
  .tech-grid { grid-template-columns: repeat(2, 1fr); }
}

@media(max-width: 520px) {
  body { padding: 20px 12px; }
  .hero { padding: 24px; }
  .hero:after { right: 15px; top: 15px; font-size: 45px; }
  .pipeline { grid-template-columns: 1fr; }
  .metrics { grid-template-columns: repeat(2, 1fr); }
}
</style>
</head>

<body>
<main class="container">

<header>
  <div class="logo">NODE<span>1</span> / GITOPS</div>
  <div class="live">
    <span class="dot"></span>
    DEPLOYMENT DASHBOARD
  </div>
</header>

<section class="hero">
  <div class="eyebrow">DEVOPS ENGINEERING PROJECT</div>

  <h1>Automate. Deploy. Scale.</h1>

  <p>
    Node1 demonstrates an automated CI/CD and GitOps workflow.
    GitHub Actions builds the application, Docker Hub stores the image,
    Helm manages deployment configuration, and Argo CD synchronizes
    workloads on a kOps-managed Kubernetes cluster.
  </p>

  <div class="hero-status">
    ⚡ CI/CD + HELM + ARGO CD + KOPS
  </div>
</section>

<h2 class="section-heading">⚙️ CI/CD <span>PIPELINE</span></h2>

<section class="pipeline">

  <article class="step">
    <div class="step-icon">📂</div>
    <div class="step-number">STEP 01</div>
    <h3>GitHub Repository</h3>
    <p>Push Node.js application code to the main branch.</p>
    <span class="step-status">● SOURCE CODE</span>
  </article>

  <article class="step">
    <div class="step-icon">🔍</div>
    <div class="step-number">STEP 02</div>
    <h3>GitHub Actions</h3>
    <p>Install dependencies, run ESLint and execute unit tests.</p>
    <span class="step-status">● QUALITY CHECKS</span>
  </article>

  <article class="step">
    <div class="step-icon">🐳</div>
    <div class="step-number">STEP 03</div>
    <h3>Docker Hub</h3>
    <p>Build the production Docker image and push versioned tags.</p>
    <span class="step-status">● IMAGE REGISTRY</span>
  </article>

  <article class="step">
    <div class="step-icon">⎈</div>
    <div class="step-number">STEP 04</div>
    <h3>Helm Repository</h3>
    <p>Automatically update the Docker image tag in values.yaml.</p>
    <span class="step-status">● GITOPS CONFIG</span>
  </article>

  <article class="step">
    <div class="step-icon">🔄</div>
    <div class="step-number">STEP 05</div>
    <h3>Argo CD</h3>
    <p>Monitor Git changes and synchronize the Helm application.</p>
    <span class="step-status">● CONTINUOUS SYNC</span>
  </article>

  <article class="step">
    <div class="step-icon">☸️</div>
    <div class="step-number">STEP 06</div>
    <h3>kOps Kubernetes</h3>
    <p>Run application replicas and perform rolling deployments.</p>
    <span class="step-status">● CONTAINER ORCHESTRATION</span>
  </article>

</section>

<h2 class="section-heading">📊 DEPLOYMENT <span>CONFIGURATION</span></h2>

<section class="metrics">

  <article class="metric-card">
    <h3>APPLICATION REPLICAS</h3>
    <div class="metric">02</div>
    <p>Desired Kubernetes pods</p>
  </article>

  <article class="metric-card">
    <h3>CONTAINER PORT</h3>
    <div class="metric">3000</div>
    <p>Node.js Express application</p>
  </article>

  <article class="metric-card">
    <h3>SERVICE NODEPORT</h3>
    <div class="metric">30080</div>
    <p>Kubernetes service configuration</p>
  </article>

  <article class="metric-card">
    <h3>IMAGE REGISTRY</h3>
    <div class="metric" style="font-size:21px">HUB</div>
    <p>Docker Hub repository</p>
  </article>

</section>

<h2 class="section-heading">🛠️ TECHNOLOGY <span>STACK</span></h2>

<section class="tech-grid">

  <article class="tech-card">
    <div class="tech-icon">🟢</div>
    <h3>Node.js</h3>
    <p>Application</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">🐙</div>
    <h3>GitHub Actions</h3>
    <p>CI/CD automation</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">🐳</div>
    <h3>Docker</h3>
    <p>Containerization</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">📦</div>
    <h3>Docker Hub</h3>
    <p>Image registry</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">⎈</div>
    <h3>Helm</h3>
    <p>Package management</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">🔄</div>
    <h3>Argo CD</h3>
    <p>GitOps delivery</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">☸️</div>
    <h3>Kubernetes</h3>
    <p>Orchestration</p>
  </article>

  <article class="tech-card">
    <div class="tech-icon">☁️</div>
    <h3>AWS + kOps</h3>
    <p>Infrastructure</p>
  </article>

</section>

<section class="info">
  <h3>🚀 PROJECT INFORMATION</h3>
  <p>
    <strong>Project:</strong> Node1 GitOps CI/CD<br>
    <strong>Application:</strong> Node.js + Express<br>
    <strong>Source Repository:</strong> GitHub<br>
    <strong>Container Registry:</strong> Docker Hub<br>
    <strong>Deployment Package:</strong> Helm Chart<br>
    <strong>GitOps Controller:</strong> Argo CD<br>
    <strong>Infrastructure:</strong> AWS + kOps Kubernetes
  </p>
</section>

<footer class="footer">
  NODE1 GITOPS PROJECT<br>
  BUILT WITH ☕ AND DEVOPS AUTOMATION
</footer>

</main>
</body>
</html>
`

app.get('/', (req, res) => {
  res.type('html').send(dashboard)
})

app.get('/health', (req, res) => {
  res.status(200).json({
    status: 'success',
    message: 'Application is healthy'
  })
})

module.exports = app

if (require.main === module) {
  app.listen(3000, '0.0.0.0', () => {
    console.log('Node1 Dashboard running on port 3000')
  })
}
