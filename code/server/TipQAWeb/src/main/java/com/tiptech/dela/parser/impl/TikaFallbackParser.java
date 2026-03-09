package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import org.apache.tika.Tika;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;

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

    public TikaFallbackParser() {
        this.tika = new Tika();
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

            doc.setRawText(text.trim());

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

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "TikaFallbackParser";
    }
}
