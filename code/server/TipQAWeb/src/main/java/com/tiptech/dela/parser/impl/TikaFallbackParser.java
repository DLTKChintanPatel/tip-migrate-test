package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ocr.OCREngine;
import com.tiptech.dela.parser.ocr.OCRException;
import org.apache.tika.Tika;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.ByteArrayOutputStream;
import java.util.zip.ZipEntry;
import java.util.zip.ZipInputStream;

/**
 * Fallback parser using Apache Tika for unsupported formats.
 *
 * Handles:
 * - Word (.docx, .doc)
 * - PowerPoint (.pptx, .ppt)
 * - OpenOffice (.odt, .ods, .odp)
 * - Text files (.txt, .csv, .json, .xml)
 * - HTML/Web (.html, .htm)
 * - Any other format Tika supports
 *
 * This parser has the LOWEST priority and is used only when no specialized parser is available.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class TikaFallbackParser implements DocumentParser {

    private static final Logger logger = LoggerFactory.getLogger(TikaFallbackParser.class);
    private static final int PRIORITY = 10; // Lowest priority - fallback only

    private final Tika tika;
    private final OCREngine ocrEngine; // nullable — injected only when OCR is configured

    public TikaFallbackParser() {
        this.tika = new Tika();
        this.ocrEngine = null;
    }

    public TikaFallbackParser(OCREngine ocrEngine) {
        this.tika = new Tika();
        this.ocrEngine = ocrEngine;
    }

    @Override
    public boolean supports(String mimeType, String fileName) {
        // This parser supports everything as a fallback
        // It will only be used if no higher-priority parser matches
        return true;
    }

    @Override
    public ParsedDocument parse(byte[] content, String fileName) throws ParseException {
        if (content == null || content.length == 0) {
            throw new ParseException("Document content is empty");
        }

        ParsedDocument doc = new ParsedDocument();
        doc.getStructure().setType("document");

        try {
            logger.info("Using Tika fallback parser for: {}", fileName);

            ByteArrayInputStream inputStream = new ByteArrayInputStream(content);
            String text = tika.parseToString(inputStream);

            if (text == null || text.trim().isEmpty()) {
                logger.warn("Tika extracted no text from: {}", fileName);
                throw new ParseException("Document contains no extractable text (may be empty or image-only)");
            }

            String trimmedText = text.trim();

            // For ZIP-based Office formats (.docx, .pptx, .xlsx), always attempt embedded-image OCR.
            // Tika extracts body text; OCR adds visual content from embedded images (charts, infographics).
            // OCR text is APPENDED (not replaced) so the chunk contains both text body AND image content.
            // PowerPoint slides are often entirely image-based; Excel embeds charts as images too.
            if (isZipBasedOfficeDoc(fileName) && ocrEngine != null && ocrEngine.isAvailable()) {
                logger.info("Attempting embedded-image OCR for Office doc (Tika extracted {} chars): {}",
                    trimmedText.length(), fileName);
                String ocrText = extractEmbeddedImagesOCR(content, fileName);
                if (ocrText != null && !ocrText.isEmpty()) {
                    trimmedText = trimmedText + "\n" + ocrText;
                    logger.info("Appended embedded-image OCR ({} chars) — total {} chars for: {}",
                        ocrText.length(), trimmedText.length(), fileName);
                } else {
                    logger.info("No embedded-image OCR text found in: {}", fileName);
                }
            }

            doc.setRawText(trimmedText);

            // Try to detect metadata
            String detectedType = tika.detect(content);
            if (detectedType != null) {
                doc.addMetadata("detectedMimeType", detectedType);
            }

            logger.info("Tika successfully extracted {} chars from: {}", text.length(), fileName);

        } catch (ParseException e) {
            throw e;
        } catch (Exception e) {
            logger.error("Tika failed to parse: {}", fileName, e);
            throw new ParseException("Failed to parse document with Tika: " + fileName, e);
        }

        return doc;
    }

    /**
     * Unzip the .docx and OCR every image found under word/media/.
     * Returns combined OCR text, or null if nothing could be extracted.
     */
    private String extractEmbeddedImagesOCR(byte[] content, String fileName) {
        StringBuilder combined = new StringBuilder();
        try (ZipInputStream zis = new ZipInputStream(new ByteArrayInputStream(content))) {
            ZipEntry entry;
            while ((entry = zis.getNextEntry()) != null) {
                String entryName = entry.getName();
                if (entryName.startsWith("word/media/")       // .docx
                        || entryName.startsWith("ppt/media/")  // .pptx
                        || entryName.startsWith("xl/media/")) { // .xlsx
                    byte[] imgBytes = readZipEntry(zis);
                    try {
                        String ocrText = ocrEngine.extractText(imgBytes, entryName);
                        if (ocrText != null && !ocrText.trim().isEmpty()
                                && !ocrText.startsWith("Image File:")) {
                            combined.append(ocrText.trim()).append("\n");
                        }
                    } catch (OCRException e) {
                        logger.warn("OCR failed for embedded image '{}' in {}: {}", entryName, fileName, e.getMessage());
                    }
                }
                zis.closeEntry();
            }
        } catch (Exception e) {
            logger.warn("Failed to read embedded images from {}: {}", fileName, e.getMessage());
            return null;
        }
        return combined.length() > 0 ? combined.toString().trim() : null;
    }

    private byte[] readZipEntry(ZipInputStream zis) throws Exception {
        ByteArrayOutputStream buffer = new ByteArrayOutputStream();
        byte[] chunk = new byte[4096];
        int read;
        while ((read = zis.read(chunk)) != -1) {
            buffer.write(chunk, 0, read);
        }
        return buffer.toByteArray();
    }

    private boolean isZipBasedOfficeDoc(String fileName) {
        if (fileName == null) return false;
        String lower = fileName.toLowerCase();
        return lower.endsWith(".docx") || lower.endsWith(".pptx") || lower.endsWith(".xlsx");
    }

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "TikaFallbackParser";
    }
}
