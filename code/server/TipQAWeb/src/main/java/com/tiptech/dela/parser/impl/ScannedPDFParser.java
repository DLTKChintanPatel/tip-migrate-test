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
        // Always support all PDFs regardless of OCR config.
        // Text-layer PDFs are handled via PDFTextStripper (no OCR needed).
        // Scanned PDFs are handled via OCR only when OCR is enabled.
        return (mimeType != null && mimeType.contains("pdf")) ||
               (fileName != null && fileName.toLowerCase().endsWith(".pdf"));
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

            // Path A: attempt text extraction first — works for all digital (text-layer) PDFs
            PDFTextStripper stripper = new PDFTextStripper();
            String extractedText = stripper.getText(document);

            if (extractedText != null && extractedText.trim().length() > MIN_TEXT_LENGTH) {
                // Text-layer PDF — use extracted text directly, no OCR needed
                logger.info("{} is a text-layer PDF ({} chars), using PDFBox extraction",
                    fileName, extractedText.trim().length());
                doc.setRawText(extractedText.trim());
                doc.addMetadata("extraction_method", "text_layer");
                doc.addMetadata("page_count", String.valueOf(document.getNumberOfPages()));
                return doc;
            }

            // Path B: little or no text found — treat as scanned PDF, apply OCR
            logger.info("{} appears to be scanned ({} chars extracted), applying OCR",
                fileName, extractedText != null ? extractedText.trim().length() : 0);

            if (!ocrEngine.getConfig().isEnabled()) {
                throw new ParseException("PDF appears to be scanned but OCR is disabled. Enable OCR in configuration to index scanned PDFs.");
            }

            // Scanned PDF — apply OCR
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
        return "PDFParser";
    }
}
