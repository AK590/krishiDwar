const puppeteer = require('puppeteer-core');
const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const wsUrl = process.env.AGY_BROWSER_WS_URL;
const PROJECT_ROOT = 'c:\\Users\\aryan\\OneDrive\\Documents\\TBI\\fsd';
const PDF_PATH = path.join(PROJECT_ROOT, 'W3_ResponsiveScreenshots_26101226.pdf');

async function run() {
  if (!wsUrl) {
    console.error('Error: AGY_BROWSER_WS_URL is not set!');
    process.exit(1);
  }

  console.log('Connecting to browser for responsive screenshot captures...');
  const browser = await puppeteer.connect({
    browserWSEndpoint: wsUrl,
    defaultViewport: null
  });

  const pages = await browser.pages();
  let page = pages[0];
  if (!page) {
    page = await browser.newPage();
  }

  // Go to Dashboard
  console.log('Navigating to Dashboard...');
  await page.goto('http://localhost:5173/dashboard', { waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 1500)); // wait for animations

  // Ensure start in Dark Mode
  const isLight = await page.evaluate(() => document.body.classList.contains('light-theme'));
  if (isLight) {
    console.log('Toggling back to Dark Mode for initial screenshots...');
    await page.evaluate(() => {
      const btn = document.querySelector('.theme-toggle-btn') || document.querySelector('.theme-toggle-btn-mobile');
      if (btn) btn.click();
    });
    await new Promise(r => setTimeout(r, 1000));
  }

  const screenshots = [];

  // Helper function to capture
  const capture = async (width, height, label, isMobile = false) => {
    console.log(`Setting viewport: ${width}x${height} (${label})...`);
    await page.setViewport({ 
      width, 
      height, 
      isMobile, 
      hasTouch: isMobile,
      deviceScaleFactor: 2
    });
    await new Promise(r => setTimeout(r, 1500)); // wait for redraw/layout
    
    const imgName = `temp_${width}_${label.replace(/\s+/g, '_')}.png`;
    const imgPath = path.join(PROJECT_ROOT, imgName);
    
    // Take full page screenshot
    await page.screenshot({ path: imgPath });
    screenshots.push({
      path: imgPath,
      width,
      height,
      label
    });
    console.log(`Saved screenshot to: ${imgPath}`);
  };

  // 1. Mobile (375px) - Dark Mode
  await capture(375, 812, 'Mobile Dark Mode', true);

  // 2. Tablet (768px) - Dark Mode
  await capture(768, 1024, 'Tablet Dark Mode', false);

  // 3. Desktop (1440px) - Dark Mode
  await capture(1440, 900, 'Desktop Dark Mode', false);

  // Toggle to Light Mode
  console.log('Toggling UI Theme to Light Mode...');
  await page.evaluate(() => {
    // Click desktop toggle button
    const btn = document.querySelector('.theme-toggle-btn');
    if (btn) btn.click();
  });
  await new Promise(r => setTimeout(r, 1500));

  // 4. Desktop (1440px) - Light Mode
  await capture(1440, 900, 'Desktop Light Mode', false);

  // 5. Mobile (375px) - Light Mode
  await capture(375, 812, 'Mobile Light Mode', true);

  // Compile PDF using pdf-lib
  console.log('Compiling Responsive screenshots PDF...');
  const pdfDoc = await PDFDocument.create();
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  const A4_WIDTH = 595.27;
  const A4_HEIGHT = 841.89;

  const primaryColor = rgb(16 / 255, 185 / 255, 129 / 255); // #10b981
  const textMuted = rgb(107 / 255, 114 / 255, 128 / 255);

  for (const shot of screenshots) {
    const page = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);
    const isLightMode = shot.label.includes('Light Mode');
    
    // Draw background color depending on mode
    const bgColor = isLightMode ? rgb(244 / 255, 248 / 255, 246 / 255) : rgb(6 / 255, 12 / 255, 9 / 255);
    const textColor = isLightMode ? rgb(31 / 255, 41 / 255, 55 / 255) : rgb(243 / 255, 244 / 255, 246 / 255);
    const borderColor = isLightMode ? rgb(200 / 255, 220 / 255, 210 / 255) : rgb(30 / 255, 58 / 255, 44 / 255);

    page.drawRectangle({
      x: 0,
      y: 0,
      width: A4_WIDTH,
      height: A4_HEIGHT,
      color: bgColor
    });

    // Draw header logo
    page.drawText('KhetiDwar Platform', {
      x: 40,
      y: A4_HEIGHT - 60,
      font: fontBold,
      size: 18,
      color: textColor
    });

    page.drawText('Responsive Showcase', {
      x: A4_WIDTH - 180,
      y: A4_HEIGHT - 58,
      font: fontBold,
      size: 11,
      color: primaryColor
    });

    // Header line
    page.drawLine({
      start: { x: 40, y: A4_HEIGHT - 75 },
      end: { x: A4_WIDTH - 40, y: A4_HEIGHT - 75 },
      thickness: 1.5,
      color: borderColor
    });

    // Page titles
    page.drawText(shot.label, {
      x: 40,
      y: A4_HEIGHT - 110,
      font: fontBold,
      size: 20,
      color: textColor
    });

    page.drawText(`Viewport dimensions: ${shot.width}px width (Rendered scale)`, {
      x: 40,
      y: A4_HEIGHT - 128,
      font: fontRegular,
      size: 11,
      color: textMuted
    });

    // Embed Image with borders
    const imgBytes = fs.readFileSync(shot.path);
    const embeddedImg = await pdfDoc.embedPng(imgBytes);

    let imgWidth, imgHeight, imgX, imgY;
    const isPortrait = shot.width < 800;

    if (isPortrait) {
      const aspectRatio = embeddedImg.width / embeddedImg.height;
      imgHeight = 500;
      imgWidth = imgHeight * aspectRatio;
      imgX = (A4_WIDTH - imgWidth) / 2;
      imgY = 160;
    } else {
      const aspectRatio = embeddedImg.width / embeddedImg.height;
      imgWidth = 515;
      imgHeight = imgWidth / aspectRatio;
      imgX = 40;
      imgY = (A4_HEIGHT - imgHeight) / 2 - 10;
    }

    // Draw card border behind image
    page.drawRectangle({
      x: imgX - 2,
      y: imgY - 2,
      width: imgWidth + 4,
      height: imgHeight + 4,
      color: borderColor
    });

    page.drawImage(embeddedImg, {
      x: imgX,
      y: imgY,
      width: imgWidth,
      height: imgHeight
    });

    // Draw footer
    page.drawLine({
      start: { x: 40, y: 65 },
      end: { x: A4_WIDTH - 40, y: 65 },
      thickness: 1,
      color: borderColor
    });

    page.drawText(`W3 Deliverables - Intern ID: 26101226`, {
      x: 40,
      y: 45,
      font: fontRegular,
      size: 9,
      color: textMuted
    });

    page.drawText(`Page ${screenshots.indexOf(shot) + 1} of 5`, {
      x: A4_WIDTH - 100,
      y: 45,
      font: fontBold,
      size: 9,
      color: primaryColor
    });

    // Cleanup temp png
    try {
      fs.unlinkSync(shot.path);
    } catch (e) {
      console.warn('Failed to delete temp png:', shot.path);
    }
  }

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(PDF_PATH, pdfBytes);
  console.log('Successfully generated W3_ResponsiveScreenshots_26101226.pdf at:', PDF_PATH);

  // Copy PDF to scratch folder
  const scratchPDFPath = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\da236a56-e08e-47df-a438-95bff4dc1eed\\W3_ResponsiveScreenshots_26101226.pdf';
  fs.writeFileSync(scratchPDFPath, pdfBytes);
  console.log('Copied Screenshots PDF to scratch:', scratchPDFPath);

  await browser.disconnect();
}

run().catch(err => {
  console.error('Execution failed:', err);
  process.exit(1);
});
