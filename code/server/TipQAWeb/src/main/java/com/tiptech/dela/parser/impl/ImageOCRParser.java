package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ocr.OCREngine;
import com.tiptech.dela.parser.ocr.OCRException;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

/**
 * Parser for image files using OCR.
 *
 * Supports:
 * - PNG (.png)
 * - JPEG (.jpg, .jpeg)
 * - TIFF (.tiff, .tif)
 * - BMP (.bmp)
 * - GIF (.gif)
 *
 * Extracts text from images using Tesseract OCR.
 *
 * Priority: 50 (above Tika fallback)
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class ImageOCRParser implements DocumentParser {

    private static final Logger logger = LoggerFactory.getLogger(ImageOCRParser.class);
    private static final int PRIORITY = 50;

    private final OCREngine ocrEngine;

    public ImageOCRParser(OCREngine ocrEngine) {
        this.ocrEngine = ocrEngine;
    }

    @Override
    public boolean supports(String mimeType, String fileName) {
        if (!ocrEngine.isAvailable()) {
            return false; // Don't claim support if OCR is disabled
        }

        // Check MIME type
        if (mimeType != null) {
            String lowerMime = mimeType.toLowerCase();
            if (lowerMime.startsWith("image/")) {
                return true;
            }
        }

        // Check file extension
        if (fileName != null) {
            String lowerName = fileName.toLowerCase();
            return lowerName.endsWith(".png") ||
                   lowerName.endsWith(".jpg") ||
                   lowerName.endsWith(".jpeg") ||
                   lowerName.endsWith(".tiff") ||
                   lowerName.endsWith(".tif") ||
                   lowerName.endsWith(".bmp") ||
                   lowerName.endsWith(".gif");
        }

        return false;
    }

    @Override
    public ParsedDocument parse(byte[] content, String fileName) throws ParseException {
        if (content == null || content.length == 0) {
            throw new ParseException("Image content is empty");
        }

        ParsedDocument doc = new ParsedDocument();
        doc.getStructure().setType("image");

        try {
            logger.info("Applying OCR to image: {} ({} KB)",
                fileName, content.length / 1024);

            // Apply OCR to the image
            String text = ocrEngine.extractText(content, fileName);

            // FIXED: Allow images with no text - set placeholder text instead of throwing error
            // Some images may genuinely have no text content (diagrams, photos, etc.)
            if (text == null || text.trim().isEmpty()) {
                logger.warn("OCR extracted no text from image: {} - using placeholder", fileName);
                text = "[Image file: " + fileName + " - No text content detected by OCR]";
                doc.addMetadata("ocr_no_text_found", "true");
            } else {
                doc.addMetadata("ocr_text_found", "true");
                logger.info("Successfully OCR'd image {} - extracted {} chars",
                    fileName, text.length());
            }

            doc.setRawText(text);
            doc.addMetadata("ocr_applied", "true");
            doc.addMetadata("file_type", getFileType(fileName));
            doc.addMetadata("file_name", fileName);

        } catch (OCRException e) {
            logger.error("OCR failed for image: {}", fileName, e);
            // FIXED: Don't fail completely - create document with error message
            // This allows the upload to succeed even if OCR fails
            String errorText = "[Image file: " + fileName + " - OCR failed: " + e.getMessage() + "]";
            doc.setRawText(errorText);
            doc.addMetadata("ocr_applied", "false");
            doc.addMetadata("ocr_error", e.getMessage());
            doc.addMetadata("file_type", getFileType(fileName));
            doc.addMetadata("file_name", fileName);

            logger.warn("OCR failed for {}, created document with placeholder text", fileName);
        } catch (Exception e) {
            logger.error("Unexpected error during image OCR: {}", fileName, e);
            throw new ParseException("Unexpected error processing image: " + fileName, e);
        }

        return doc;
    }

    /**
     * Extract file type from filename.
     */
    private String getFileType(String fileName) {
        if (fileName == null || !fileName.contains(".")) {
            return "unknown";
        }

        int lastDot = fileName.lastIndexOf('.');
        return fileName.substring(lastDot + 1).toUpperCase();
    }

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "ImageOCRParser";
    }
}
