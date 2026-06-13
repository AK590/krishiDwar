const puppeteer = require('puppeteer-core');
const fs = require('fs');
const path = require('path');

const wsUrl = process.env.AGY_BROWSER_WS_URL;
const SCRATCH_DIR = __dirname;
const PROJECT_ROOT = 'c:\\Users\\aryan\\OneDrive\\Documents\\TBI\\fsd';
const PDF_PATH = path.join(PROJECT_ROOT, 'W2_FrontendScreenshots_26101226.pdf');

async function run() {
  if (!wsUrl) {
    console.error('Error: AGY_BROWSER_WS_URL is not set in environment!');
    process.exit(1);
  }

  console.log('Connecting to active browser at:', wsUrl);
  const browser = await puppeteer.connect({
    browserWSEndpoint: wsUrl,
    defaultViewport: null
  });

  const pages = await browser.pages();
  let page = pages[0];
  if (!page) {
    page = await browser.newPage();
  }
  
  // 1. Home Page (Desktop)
  console.log('Navigating to Home Page (Desktop)...');
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle2' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 2000)); // wait for animations
  const pathDesktop = path.join(SCRATCH_DIR, 'home_desktop.png');
  await page.screenshot({ path: pathDesktop });
  console.log('Saved Home Desktop screenshot to:', pathDesktop);

  // 2. Home Page (Mobile)
  console.log('Configuring Viewport for Mobile...');
  // Simulating Pixel 5 viewport height and width
  await page.setViewport({ 
    width: 393, 
    height: 851, 
    isMobile: true, 
    hasTouch: true, 
    deviceScaleFactor: 2.75 
  });
  await new Promise(r => setTimeout(r, 1000)); // wait for transition
  const pathMobile = path.join(SCRATCH_DIR, 'home_mobile.png');
  await page.screenshot({ path: pathMobile });
  console.log('Saved Home Mobile screenshot to:', pathMobile);

  // 3. Dashboard Page (Desktop)
  console.log('Navigating to Dashboard (Desktop)...');
  await page.setViewport({ width: 1920, height: 1080 });
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle2' });
  await page.evaluate(() => window.scrollTo(0, 0));
  await new Promise(r => setTimeout(r, 2000)); // wait for animation
  const pathDashboard = path.join(SCRATCH_DIR, 'dashboard_desktop.png');
  await page.screenshot({ path: pathDashboard });
  console.log('Saved Dashboard screenshot to:', pathDashboard);

  // Create layout HTML for print PDF compilation
  console.log('Creating HTML page for PDF print compilation...');
  const htmlContent = `
  <!DOCTYPE html>
  <html>
  <head>
    <meta charset="utf-8">
    <title>KhetiDwar Screenshot Submission</title>
    <style>
      @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@400;600;800&display=swap');
      body {
        margin: 0;
        padding: 0;
        font-family: 'Outfit', sans-serif;
        background-color: #030705;
        color: #f3f4f6;
        -webkit-print-color-adjust: exact;
        print-color-adjust: exact;
      }
      .page {
        page-break-after: always;
        width: 210mm;
        height: 297mm;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        align-items: center;
        box-sizing: border-box;
        padding: 24mm 20mm;
        position: relative;
        background: radial-gradient(circle at 10% 10%, rgba(16, 185, 129, 0.04) 0%, transparent 60%), #040806;
      }
      .header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        width: 100%;
        border-bottom: 2px solid rgba(16, 185, 129, 0.2);
        padding-bottom: 15px;
      }
      .logo {
        font-size: 24px;
        font-weight: 800;
        color: #f3f4f6;
      }
      .logo span {
        color: #10b981;
      }
      .badge {
        background: rgba(16, 185, 129, 0.1);
        border: 1px solid rgba(16, 185, 129, 0.3);
        color: #10b981;
        font-size: 12px;
        font-weight: 600;
        padding: 4px 12px;
        border-radius: 9999px;
      }
      .title {
        font-size: 26px;
        font-weight: 800;
        margin-top: 30px;
        margin-bottom: 8px;
        color: #f3f4f6;
        text-align: center;
      }
      .subtitle {
        font-size: 14px;
        color: #9ca3af;
        margin-bottom: 30px;
        text-align: center;
      }
      .img-container {
        flex-grow: 1;
        display: flex;
        justify-content: center;
        align-items: center;
        width: 100%;
        max-height: 160mm;
        overflow: hidden;
      }
      img {
        max-width: 100%;
        max-height: 100%;
        border-radius: 12px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5),
                    0 0 0 1px rgba(255, 255, 255, 0.05);
        object-fit: contain;
      }
      .mobile-img {
        max-height: 100%;
        border-radius: 20px;
      }
      .footer {
        width: 100%;
        display: flex;
        justify-content: space-between;
        align-items: center;
        border-top: 1px solid rgba(255, 255, 255, 0.05);
        padding-top: 20px;
        font-size: 12px;
        color: #6b7280;
      }
      .footer-id {
        font-weight: 600;
        color: #10b981;
      }
    </style>
  </head>
  <body>
    <!-- PAGE 1: Home Desktop -->
    <div class="page">
      <div class="header">
        <div class="logo">🌿 Kheti<span>Dwar</span></div>
        <div class="badge">W2 Deliverable</div>
      </div>
      <div>
        <div class="title">Home Page - Desktop View</div>
        <div class="subtitle">Full width responsive display of KhetiDwar web app (1920x1080)</div>
      </div>
      <div class="img-container">
        <img src="home_desktop.png" alt="Home Desktop">
      </div>
      <div class="footer">
        <div>Submission Pack: W2_FrontendScreenshots_26101226.pdf</div>
        <div class="footer-id">Intern ID: 26101226</div>
      </div>
    </div>

    <!-- PAGE 2: Home Mobile -->
    <div class="page">
      <div class="header">
        <div class="logo">🌿 Kheti<span>Dwar</span></div>
        <div class="badge">W2 Deliverable</div>
      </div>
      <div>
        <div class="title">Home Page - Mobile View</div>
        <div class="subtitle">Mobile preset (Pixel 5) demonstrating responsive wrapping and layout (393x851)</div>
      </div>
      <div class="img-container">
        <img class="mobile-img" src="home_mobile.png" alt="Home Mobile">
      </div>
      <div class="footer">
        <div>Submission Pack: W2_FrontendScreenshots_26101226.pdf</div>
        <div class="footer-id">Intern ID: 26101226</div>
      </div>
    </div>

    <!-- PAGE 3: Dashboard Desktop -->
    <div class="page">
      <div class="header">
        <div class="logo">🌿 Kheti<span>Dwar</span></div>
        <div class="badge">W2 Deliverable</div>
      </div>
      <div>
        <div class="title">Dashboard - Desktop View</div>
        <div class="subtitle">Inner dashboard containing NPK crop predictor and metrics (1920x1080)</div>
      </div>
      <div class="img-container">
        <img src="dashboard_desktop.png" alt="Dashboard Desktop">
      </div>
      <div class="footer">
        <div>Submission Pack: W2_FrontendScreenshots_26101226.pdf</div>
        <div class="footer-id">Intern ID: 26101226</div>
      </div>
    </div>
  </body>
  </html>
  `;

  const htmlPath = path.join(SCRATCH_DIR, 'pdf_layout.html');
  fs.writeFileSync(htmlPath, htmlContent);
  console.log('Saved layout HTML to:', htmlPath);

  // Print PDF
  console.log('Navigating to print layout HTML and printing to PDF...');
  const fileUrl = 'file:///' + htmlPath.replace(/\\/g, '/');
  await page.goto(fileUrl, { waitUntil: 'networkidle2' });
  await page.pdf({
    path: PDF_PATH,
    format: 'A4',
    printBackground: true
  });
  console.log('Successfully generated screenshot PDF at:', PDF_PATH);

  // Also copy PDF to scratch directory for quick references/artifacts
  const scratchPDFPath = path.join(SCRATCH_DIR, 'W2_FrontendScreenshots_26101226.pdf');
  fs.copyFileSync(PDF_PATH, scratchPDFPath);
  console.log('Copied PDF to scratch for artifacts:', scratchPDFPath);

  await page.close();
  await browser.disconnect();
  console.log('Completed successfully!');
}

run().catch(err => {
  console.error('Execution failed:', err);
  process.exit(1);
});
