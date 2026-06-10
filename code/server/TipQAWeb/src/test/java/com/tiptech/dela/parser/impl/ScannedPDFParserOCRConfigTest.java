package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ocr.OCRConfiguration;
import com.tiptech.dela.parser.ocr.OCREngine;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for ScannedPDFParser — OCR configuration behaviour.
 *
 * Covers the critical path fixed in PR 187878 (Bug 262418):
 *
 *   When OCR is DISABLED and a PDF has no text layer (scanned),
 *   the parser must throw ParseException with a clear "OCR is disabled" message
 *   rather than silently failing or proceeding without OCR.
 *
 *   When OCR is DISABLED but the PDF has a text layer,
 *   the parser must still succeed using PDFBox extraction (no OCR required).
 *
 * These two paths are the uncovered branches in the existing ScannedPDFParserTest.
 *
 * @author Ramesh
 * @version 1.0.0
 */
@DisplayName("ScannedPDFParser — OCR Config Behaviour Tests")
class ScannedPDFParserOCRConfigTest {

    // ============================================================
    // OCR Disabled + Scanned PDF → must fail with clear message
    // ============================================================

    @Test
    @DisplayName("Should throw ParseException when OCR disabled and PDF is scanned (no text layer)")
    void testOCRDisabled_ScannedPDF_ThrowsWithMessage() throws IOException {
        ScannedPDFParser parser = buildParser(false);
        byte[] scannedPdf = createBlankPDF();

        ParseException ex = assertThrows(ParseException.class,
            () -> parser.parse(scannedPdf, "scanned_invoice.pdf"),
            "Must throw ParseException when OCR is disabled and PDF has no text layer"
        );

        assertTrue(ex.getMessage().contains("OCR is disabled"),
            "Exception message must state 'OCR is disabled', got: " + ex.getMessage());
    }

    @Test
    @DisplayName("Should throw ParseException when OCR disabled and PDF has minimal text (below threshold)")
    void testOCRDisabled_MinimalTextPDF_ThrowsWithMessage() throws IOException {
        ScannedPDFParser parser = buildParser(false);
        // Text shorter than MIN_TEXT_LENGTH (50 chars) → treated as scanned
        byte[] thinPdf = createPDFWithText("Short");

        ParseException ex = assertThrows(ParseException.class,
            () -> parser.parse(thinPdf, "thin_doc.pdf"),
            "PDF with insufficient text must be treated as scanned when OCR is disabled"
        );

        assertTrue(ex.getMessage().contains("OCR is disabled"),
            "Exception message must state 'OCR is disabled', got: " + ex.getMessage());
    }

    // ============================================================
    // OCR Disabled + Text-layer PDF → must succeed without OCR
    // ============================================================

    @Test
    @DisplayName("Should parse text-layer PDF successfully even when OCR is disabled")
    void testOCRDisabled_TextLayerPDF_Succeeds() throws IOException {
        ScannedPDFParser parser = buildParser(false);
        byte[] textPdf = createPDFWithText(
            "This is a fully digital PDF with sufficient text content for PDFBox extraction."
        );

        ParsedDocument doc = assertDoesNotThrow(
            () -> parser.parse(textPdf, "digital_doc.pdf"),
            "Text-layer PDF must parse successfully regardless of OCR config"
        );

        assertEquals("text_layer", doc.getMetadata().get("extraction_method"),
            "Should use text_layer extraction — no OCR involved");
        assertNotNull(doc.getRawText(), "Should have extracted text");
        assertFalse(doc.getRawText().isEmpty(), "Extracted text must not be empty");
    }

    // ============================================================
    // OCR Enabled + Text-layer PDF → uses PDFBox, not OCR
    // ============================================================

    @Test
    @DisplayName("Should use text_layer extraction for digital PDF even when OCR is enabled")
    void testOCREnabled_TextLayerPDF_UsesPDFBox() throws IOException {
        ScannedPDFParser parser = buildParser(true);
        byte[] textPdf = createPDFWithText(
            "This document has a proper text layer and should not require OCR processing at all."
        );

        ParsedDocument doc = assertDoesNotThrow(
            () -> parser.parse(textPdf, "digital_report.pdf")
        );

        assertEquals("text_layer", doc.getMetadata().get("extraction_method"),
            "Digital PDF must use text_layer path even when OCR is enabled");
        assertNull(doc.getMetadata().get("ocr_applied"),
            "ocr_applied metadata must not be set for text-layer PDFs");
    }

    // ============================================================
    // OCR Configuration defaults
    // ============================================================

    @Test
    @DisplayName("OCRConfiguration should default to enabled=true")
    void testOCRConfiguration_DefaultEnabled() {
        OCRConfiguration config = new OCRConfiguration();
        assertTrue(config.isEnabled(), "OCR must be enabled by default");
    }

    @Test
    @DisplayName("OCRConfiguration should default to language 'eng'")
    void testOCRConfiguration_DefaultLanguage() {
        OCRConfiguration config = new OCRConfiguration();
        assertEquals("eng", config.getLanguage(), "Default OCR language must be 'eng'");
    }

    // ============================================================
    // Helpers
    // ============================================================

    private ScannedPDFParser buildParser(boolean ocrEnabled) {
        OCRConfiguration config = new OCRConfiguration();
        config.setEnabled(ocrEnabled);
        config.setLanguage("eng");
        return new ScannedPDFParser(new OCREngine(config));
    }

    private byte[] createBlankPDF() throws IOException {
        PDDocument document = new PDDocument();
        document.addPage(new PDPage());
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        document.save(baos);
        document.close();
        return baos.toByteArray();
    }

    private byte[] createPDFWithText(String text) throws IOException {
        PDDocument document = new PDDocument();
        PDPage page = new PDPage();
        document.addPage(page);
        PDPageContentStream stream = new PDPageContentStream(document, page);
        stream.beginText();
        stream.setFont(PDType1Font.HELVETICA, 12);
        stream.newLineAtOffset(50, 700);
        stream.showText(text);
        stream.endText();
        stream.close();
        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        document.save(baos);
        document.close();
        return baos.toByteArray();
    }
}
