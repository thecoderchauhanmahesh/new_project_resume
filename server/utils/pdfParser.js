const { PDFParse } = require("pdf-parse");
const mammoth = require("mammoth");

/**
 * Extracts text from a file buffer based on mimetype.
 * @param {Buffer} buffer - File buffer
 * @param {string} mimetype - File mimetype
 * @returns {Promise<string>} Extracted text
 */
async function extractText(buffer, mimetype) {
  if (mimetype === "application/pdf") {
    try {
      const parser = new PDFParse({ data: buffer });
      const result = await parser.getText();
      await parser.destroy();
      return result.text;
    } catch (error) {
      console.error("PDF parse error:", error);
      throw new Error("Failed to parse PDF file.");
    }
  } else if (
    mimetype === "application/vnd.openxmlformats-officedocument.wordprocessingml.document" || 
    mimetype === "application/msword"
  ) {
    try {
      const result = await mammoth.extractRawText({ buffer });
      return result.value;
    } catch (error) {
      throw new Error("Failed to parse DOCX file.");
    }
  } else {
    throw new Error("Unsupported file format. Please upload a PDF or DOCX file.");
  }
}

module.exports = {
  extractText
};
