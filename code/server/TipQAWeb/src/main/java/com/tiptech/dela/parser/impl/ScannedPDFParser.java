package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ocr.OCREngine;
import com.tiptech.dela.parser.ocr.OCRException;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.rendering.PDFRenderer;
import org.apache.pdfbox.text.PDFTextStripper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.awt.image.BufferedImage;
import java.io.ByteArrayInputStream;
import java.io.IOException;

/**
 * Parser for scanned PDF files using OCR.
 *
 * Detects PDFs with no text layer (scanned/image-based) and applies OCR
 * to extract text from the page images.
 *
 * Process:
 * 1. Try text extraction with PDFBox
 * 2. If text is empty/minimal → Treat as scanned PDF
 * 3. Render pages as images
 * 4. Apply Tesseract OCR
 * 5. Combine text from all pages
 *
 * Priority: 60 (between structured parsers and fallback)
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class ScannedPDFParser implements DocumentParser {

    private static final Logger logger = LoggerFactory.getLogger(ScannedPDFParser.class);
    private static final int PRIORITY = 60;
    private static final int MIN_TEXT_LENGTH = 50; // Chars to consider as "has text"
    private static final int MAX_PAGES_TO_OCR = 50; // Limit pages for performance

    private final OCREngine ocrEngine;

    public ScannedPDFParser(OCREngine ocrEngine) {
        this.ocrEngine = ocrEngine;
    }

    @Override
    public boolean supports(String mimeType, String fileName) {
        // Check if OCR is enabled (user configuration)
        // Note: We check config.isEnabled() rather than ocrEngine.isAvailable()
        // because the parser can still gracefully handle PDFs even when Tesseract
        // is not fully available (it uses regular text extraction or returns metadata)
        if (!ocrEngine.getConfig().isEnabled()) {
            return false; // Don't claim support if OCR is disabled
        }

        boolean isPdf = (mimeType != null && mimeType.contains("pdf")) ||
                       (fileName != null && fileName.toLowerCase().endsWith(".pdf"));

        return isPdf;
    }

    @Override
    public ParsedDocument parse(byte[] content, String fileName) throws ParseException {
        if (content == null || content.length == 0) {
            throw new ParseException("PDF content is empty");
        }

        ParsedDocument doc = new ParsedDocument();
        doc.getStructure().setType("document");

        try (ByteArrayInputStream inputStream = new ByteArrayInputStream(content);
             PDDocument document = PDDocument.load(inputStream)) {

            // First, try regular text extraction
            PDFTextStripper stripper = new PDFTextStripper();
            String extractedText = stripper.getText(document);

            // If PDF has sufficient text, it's not scanned - reject it
            // Let a regular PDF parser handle it instead
            if (extractedText != null && extractedText.trim().length() > MIN_TEXT_LENGTH) {
                logger.debug("{} has text layer ({} chars), rejecting as it's not a scanned PDF",
                    fileName, extractedText.length());
                throw new ParseException("PDF has text layer - not a scanned PDF. Use regular PDF parser instead.");
            }

            logger.info("{} appears to be scanned (only {} chars), applying OCR",
                fileName, extractedText != null ? extractedText.trim().length() : 0);

            // This is a scanned PDF - apply OCR
            String ocrText = performOCR(document, fileName);

            doc.setRawText(ocrText);
            doc.addMetadata("ocr_applied", "true");
            doc.addMetadata("page_count", String.valueOf(document.getNumberOfPages()));

            logger.info("Successfully OCR'd {} - extracted {} chars from {} pages",
                fileName, ocrText.length(), document.getNumberOfPages());

        } catch (ParseException e) {
            throw e;  // re-throw as-is, don't double-wrap
        } catch (IOException e) {
            throw new ParseException("Failed to load PDF: " + fileName, e);
        } catch (Exception e) {
            throw new ParseException("Unexpected error parsing PDF: " + fileName, e);
        }

        return doc;
    }

    /**
     * Perform OCR on all pages of the PDF.
     */
    private String performOCR(PDDocument document, String fileName) throws ParseException {
        StringBuilder allText = new StringBuilder();
        PDFRenderer renderer = new PDFRenderer(document);

        int pageCount = Math.min(document.getNumberOfPages(), MAX_PAGES_TO_OCR);

        if (document.getNumberOfPages() > MAX_PAGES_TO_OCR) {
            logger.warn("PDF has {} pages, limiting OCR to first {} pages",
                document.getNumberOfPages(), MAX_PAGES_TO_OCR);
        }

        for (int pageNum = 0; pageNum < pageCount; pageNum++) {
            try {
                logger.debug("OCR processing page {} of {}", pageNum + 1, pageCount);

                // Render page to image (300 DPI for good OCR quality)
                BufferedImage image = renderer.renderImageWithDPI(pageNum, 300);

                // Apply OCR to the page image
                String pageText = ocrEngine.extractText(image,
                    fileName + " [page " + (pageNum + 1) + "]");

                if (pageText != null && !pageText.trim().isEmpty()) {
                    allText.append("--- Page ").append(pageNum + 1).append(" ---\n\n");
                    allText.append(pageText).append("\n\n");
                }

            } catch (IOException e) {
                logger.error("Failed to render page {} of {}", pageNum + 1, fileName, e);
                // Continue with other pages
            } catch (OCRException e) {
                logger.error("OCR failed for page {} of {}", pageNum + 1, fileName, e);
                // Continue with other pages
            }
        }

        String finalText = allText.toString().trim();

        if (finalText.isEmpty()) {
            throw new ParseException("OCR extracted no text from PDF: " + fileName);
        }

        return finalText;
    }

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "ScannedPDFParser";
    }
}
