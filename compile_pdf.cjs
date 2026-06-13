const { PDFDocument, StandardFonts, rgb } = require('pdf-lib');
const fs = require('fs');
const path = require('path');

const PROJECT_ROOT = 'c:\\Users\\aryan\\OneDrive\\Documents\\TBI\\fsd';
const PDF_PATH = path.join(PROJECT_ROOT, 'W2_FrontendScreenshots_26101226.pdf');

async function run() {
  console.log('Compiling PDF from screenshots using pdf-lib...');
  const pdfDoc = await PDFDocument.create();
  
  // Embed standard fonts
  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);

  // Read images
  const homeDesktopBytes = fs.readFileSync(path.join(PROJECT_ROOT, 'home_desktop.png'));
  const homeMobileBytes = fs.readFileSync(path.join(PROJECT_ROOT, 'home_mobile.png'));
  const dashboardBytes = fs.readFileSync(path.join(PROJECT_ROOT, 'dashboard_desktop.png'));

  // Embed PNG images
  const homeDesktopImg = await pdfDoc.embedPng(homeDesktopBytes);
  const homeMobileImg = await pdfDoc.embedPng(homeMobileBytes);
  const dashboardImg = await pdfDoc.embedPng(dashboardBytes);

  const primaryColor = rgb(16 / 255, 185 / 255, 129 / 255); // #10b981
  const bgDark = rgb(4 / 255, 8 / 255, 6 / 255); // background
  const textMuted = rgb(156 / 255, 163 / 255, 175 / 255);
  const textWhite = rgb(243 / 255, 244 / 255, 246 / 255);

  // A4 dimensions: 595.27 x 841.89 points
  const A4_WIDTH = 595.27;
  const A4_HEIGHT = 841.89;

  const pagesData = [
    {
      title: 'Home Page - Desktop View',
      subtitle: 'Responsive landing page showing Hero and Services grid (1920x1080)',
      img: homeDesktopImg,
      isMobile: false
    },
    {
      title: 'Home Page - Mobile View',
      subtitle: 'Mobile viewport simulation showing collapsed menu and stacked layout',
      img: homeMobileImg,
      isMobile: true
    },
    {
      title: 'Dashboard Page - Desktop View',
      subtitle: 'Farmer console containing metrics and NPK soil predictor (1920x1080)',
      img: dashboardImg,
      isMobile: false
    }
  ];

  for (const item of pagesData) {
    const page = pdfDoc.addPage([A4_WIDTH, A4_HEIGHT]);

    // Draw background
    page.drawRectangle({
      x: 0,
      y: 0,
      width: A4_WIDTH,
      height: A4_HEIGHT,
      color: bgDark
    });

    // Draw header logo
    page.drawText('🌿 KhetiDwar', {
      x: 40,
      y: A4_HEIGHT - 60,
      size: 20,
      font: fontBold,
      color: textWhite
    });

    page.drawText('W2 Deliverable', {
      x: A4_WIDTH - 140,
      y: A4_HEIGHT - 58,
      size: 11,
      font: fontBold,
      color: primaryColor
    });

    // Draw header border
    page.drawLine({
      start: { x: 40, y: A4_HEIGHT - 75 },
      end: { x: A4_WIDTH - 40, y: A4_HEIGHT - 75 },
      thickness: 1.5,
      color: rgb(30 / 255, 58 / 255, 44 / 255)
    });

    // Draw page titles
    page.drawText(item.title, {
      x: 40,
      y: A4_HEIGHT - 110,
      size: 22,
      font: fontBold,
      color: textWhite
    });

    page.drawText(item.subtitle, {
      x: 40,
      y: A4_HEIGHT - 128,
      size: 11,
      font: fontRegular,
      color: textMuted
    });

    // Embed Image with borders
    let imgWidth, imgHeight, imgX, imgY;

    if (item.isMobile) {
      // Mobile image aspect ratio
      const aspectRatio = item.img.width / item.img.height;
      imgHeight = 500;
      imgWidth = imgHeight * aspectRatio;
      imgX = (A4_WIDTH - imgWidth) / 2;
      imgY = 160;
    } else {
      // Desktop image aspect ratio
      const aspectRatio = item.img.width / item.img.height;
      imgWidth = 515; // standard width with 40 margins
      imgHeight = imgWidth / aspectRatio;
      imgX = 40;
      imgY = (A4_HEIGHT - imgHeight) / 2 - 10;
    }

    // Draw border/shadow box behind image
    page.drawRectangle({
      x: imgX - 2,
      y: imgY - 2,
      width: imgWidth + 4,
      height: imgHeight + 4,
      color: rgb(20 / 255, 35 / 255, 27 / 255)
    });

    // Draw actual image
    page.drawImage(item.img, {
      x: imgX,
      y: imgY,
      width: imgWidth,
      height: imgHeight
    });

    // Draw footer border
    page.drawLine({
      start: { x: 40, y: 65 },
      end: { x: A4_WIDTH - 40, y: 65 },
      thickness: 1,
      color: rgb(25 / 255, 35 / 255, 30 / 255)
    });

    // Draw footer texts
    page.drawText('Submission Pack: W2_FrontendScreenshots_26101226.pdf', {
      x: 40,
      y: 45,
      size: 9,
      font: fontRegular,
      color: textMuted
    });

    page.drawText('Intern ID: 26101226', {
      x: A4_WIDTH - 150,
      y: 45,
      size: 10,
      font: fontBold,
      color: primaryColor
    });
  }

  const pdfBytes = await pdfDoc.save();
  fs.writeFileSync(PDF_PATH, pdfBytes);
  console.log('Successfully created PDF at:', PDF_PATH);

  // Copy PDF to scratch folder too as fallback/artifact
  const scratchPDFPath = 'C:\\Users\\aryan\\.gemini\\antigravity\\brain\\da236a56-e08e-47df-a438-95bff4dc1eed\\W2_FrontendScreenshots_26101226.pdf';
  fs.writeFileSync(scratchPDFPath, pdfBytes);
  console.log('Copied PDF to scratch:', scratchPDFPath);
}

run().catch(err => {
  console.error('Failed to compile PDF:', err);
  process.exit(1);
});
