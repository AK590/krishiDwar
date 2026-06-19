const puppeteer = require('puppeteer-core');
const { PDFDocument } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const wsUrl = process.env.AGY_BROWSER_WS_URL;
const PROJECT_ROOT = 'c:\\Users\\aryan\\OneDrive\\Documents\\TBI\\fsd';
const PDF_PATH = path.join(PROJECT_ROOT, 'W3_Wireframes_26101226.pdf');

async function run() {
  if (!wsUrl) {
    console.error('Error: AGY_BROWSER_WS_URL is not set!');
    process.exit(1);
  }

  console.log('Connecting to browser for wireframe capture...');
  const browser = await puppeteer.connect({
    browserWSEndpoint: wsUrl,
    defaultViewport: null
  });

  const pages = await browser.pages();
  let page = pages[0];
  if (!page) {
    page = await browser.newPage();
  }

  // Set high resolution viewport to capture crisp text
  await page.setViewport({ width: 1200, height: 1600, deviceScaleFactor: 2 });

  const fileUrl = 'file:///' + path.join(PROJECT_ROOT, 'wireframes_layout.html').replace(/\\/g, '/');
  console.log('Navigating to wireframes layout HTML:', fileUrl);
  await page.goto(fileUrl, { waitUntil: 'networkidle2' });

  // Query all A4 wireframe page elements
  const pageElements = await page.$$('.page');
  console.log(`Found ${pageElements.length} wireframe screens. Capturing PNGs...`);

  const pngPaths = [];
  for (let i = 0; i < pageElements.length; i++) {
    const pngPath = path.join(PROJECT_ROOT, `wf_page_${i}.png`);
    await pageElements[i].screenshot({ path: pngPath });
    pngPaths.push(pngPath);
    console.log(`Captured wireframe page ${i + 1} to: ${pngPath}`);
  }

  // Compile PDF using pdf-lib
  console.log('Compiling wireframes PDF using pdf-lib...');
  const pdfDoc = await PDFDocument.create();
  const A4_WIDTH = 595.27;
  const A4_HEIGHT = 841.89;

  for (const pngPath of pngPaths) {
    const pngBytes = fs.readFileSync(pngPath);
    const pngImage = await pdfDoc.embedPng(pngBytes);
    
    const pdfPage = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
    
    // Draw the image to fit the page exactly
    pdfPage.drawImage(pngImage, {
      x: 0,
      y: 0,
      width: A4_WIDTH,
      height: A4_HEIGHT
    });
    
    // Delete temporary PNG
    try {
      fs.unlinkSync(pngPath);
    } catch (e) {
      console.warn('Failed to delete temp png:', pngPath);
    }
  }

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(PDF_PATH, pdfBytes);
  console.log('Successfully generated W3_Wireframes_26101226.pdf at:', PDF_PATH);

  // Copy PDF to scratch folder for fallback/artifact
  const scratchPDFPath = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\da236a56-e08e-47df-a438-95bff4dc1eed\\W3_Wireframes_26101226.pdf';
  fs.writeFileSync(scratchPDFPath, pdfBytes);
  console.log('Copied Wireframes PDF to scratch:', scratchPDFPath);

  await browser.disconnect();
}

run().catch(err => {
  console.error('Execution failed:', err);
  process.exit(1);
});
