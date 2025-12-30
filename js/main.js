function generateResume() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  // Get form values
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;
  const phone = document.getElementById("phone").value;
  const skills = document.getElementById("skills").value;
  const summary = document.getElementById("summary").value;

  let y = 20;

  doc.setFontSize(18);
  doc.text(name, 20, y);
  y += 10;

  doc.setFontSize(12);
  doc.text(`Email: ${email}`, 20, y);
  y += 8;

  doc.text(`Phone: ${phone}`, 20, y);
  y += 10;

  doc.setFontSize(14);
  doc.text("Professional Summary", 20, y);
  y += 8;

  doc.setFontSize(12);
  doc.text(summary, 20, y, { maxWidth: 170 });
  y += 20;

  doc.setFontSize(14);
  doc.text("Skills", 20, y);
  y += 8;

  doc.setFontSize(12);
  doc.text(skills, 20, y, { maxWidth: 170 });

  doc.save("resume.pdf");
}
function generateInvoice() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  const clientName = document.getElementById("clientName").value;
  const invoiceNumber = document.getElementById("invoiceNumber").value;
  const invoiceDate = document.getElementById("invoiceDate").value;
  const itemName = document.getElementById("itemName").value;
  const itemPrice = document.getElementById("itemPrice").value;

  let y = 20;

  doc.setFontSize(18);
  doc.text("INVOICE", 20, y);
  y += 10;

  doc.setFontSize(12);
  doc.text(`Client: ${clientName}`, 20, y);
  y += 8;

  doc.text(`Invoice #: ${invoiceNumber}`, 20, y);
  y += 8;

  doc.text(`Date: ${invoiceDate}`, 20, y);
  y += 12;

  doc.line(20, y, 190, y);
  y += 10;

  doc.text(`Item: ${itemName}`, 20, y);
  y += 8;

  doc.text(`Amount: $${itemPrice}`, 20, y);
  y += 15;

  doc.setFontSize(14);
  doc.text(`Total: $${itemPrice}`, 20, y);

  doc.save("invoice.pdf");
}
function generateCertificate() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("landscape");

  const name = document.getElementById("studentName").value;
  const course = document.getElementById("courseName").value;
  const date = document.getElementById("certDate").value;

  doc.setFontSize(30);
  doc.text("Certificate of Completion", 148, 40, { align: "center" });

  doc.setFontSize(18);
  doc.text("This certifies that", 148, 60, { align: "center" });

  doc.setFontSize(26);
  doc.text(name, 148, 80, { align: "center" });

  doc.setFontSize(16);
  doc.text("has successfully completed", 148, 100, { align: "center" });

  doc.setFontSize(20);
  doc.text(course, 148, 120, { align: "center" });

  doc.setFontSize(14);
  doc.text(`Date: ${date}`, 148, 145, { align: "center" });

  doc.save("certificate.pdf");
}
async function mergePDFs() {
  const files = document.getElementById("pdfFiles").files;

  if (files.length < 2) {
    alert("Please select at least 2 PDF files");
    return;
  }

  const mergedPdf = await PDFLib.PDFDocument.create();

  for (let file of files) {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await PDFLib.PDFDocument.load(arrayBuffer);
    const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
    pages.forEach(page => mergedPdf.addPage(page));
  }

  const mergedPdfBytes = await mergedPdf.save();

  const blob = new Blob([mergedPdfBytes], { type: "application/pdf" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "merged.pdf";
  link.click();
}
async function splitPDF() {
  const fileInput = document.getElementById("splitPdfFile");
  const splitPage = parseInt(document.getElementById("splitPage").value);

  if (!fileInput.files.length || !splitPage) {
    alert("Please select a PDF and enter page number");
    return;
  }

  const file = fileInput.files[0];
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await PDFLib.PDFDocument.load(arrayBuffer);

  const totalPages = pdf.getPageCount();

  if (splitPage >= totalPages) {
    alert("Page number must be less than total pages");
    return;
  }

  // First PDF
  const pdf1 = await PDFLib.PDFDocument.create();
  const pages1 = await pdf1.copyPages(pdf, [...Array(splitPage).keys()]);
  pages1.forEach(p => pdf1.addPage(p));

  // Second PDF
  const pdf2 = await PDFLib.PDFDocument.create();
  const pages2 = await pdf2.copyPages(
    pdf,
    [...Array(totalPages - splitPage).keys()].map(i => i + splitPage)
  );
  pages2.forEach(p => pdf2.addPage(p));

  // Download first part
  const bytes1 = await pdf1.save();
  downloadPDF(bytes1, "part-1.pdf");

  // Download second part
  const bytes2 = await pdf2.save();
  downloadPDF(bytes2, "part-2.pdf");
}

function downloadPDF(bytes, filename) {
  const blob = new Blob([bytes], { type: "application/pdf" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
}
