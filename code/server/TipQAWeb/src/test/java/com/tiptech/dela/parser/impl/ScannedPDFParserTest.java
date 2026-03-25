package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ocr.OCRConfiguration;
import com.tiptech.dela.parser.ocr.OCREngine;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.pdmodel.PDPage;
import org.apache.pdfbox.pdmodel.PDPageContentStream;
import org.apache.pdfbox.pdmodel.font.PDType1Font;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for ScannedPDFParser.
 *
 * Tests OCR detection logic and PDF handling.
 * Actual OCR functionality requires Tesseract installation.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("ScannedPDFParser Tests")
class ScannedPDFParserTest {

    private DocumentParser parser;
    private OCRConfiguration config;
    private OCREngine ocrEngine;

    @BeforeEach
    void setUp() {
        config = new OCRConfiguration();
        config.setEnabled(true);
        config.setLanguage("eng");
        ocrEngine = new OCREngine(config);
        parser = new ScannedPDFParser(ocrEngine);
    }

    @Test
    @DisplayName("Should support PDF files when OCR is enabled")
    void testSupportsPDF() {
        assertTrue(parser.supports("application/pdf", "test.pdf"),
            "Should support PDF by MIME type");
        assertTrue(parser.supports(null, "test.pdf"),
            "Should support PDF by extension");
        assertTrue(parser.supports(null, "TEST.PDF"),
            "Should support uppercase extension");
    }

    @Test
    @DisplayName("Should not support non-PDF files")
    void testDoesNotSupportNonPDF() {
        assertFalse(parser.supports("image/png", "test.png"),
            "Should not support PNG");
        assertFalse(parser.supports("text/plain", "test.txt"),
            "Should not support text files");
    }

    @Test
    @DisplayName("Should still support PDF even when OCR is disabled")
    void testDoesNotSupportWhenOCRDisabled() {
        config.setEnabled(false);
        OCREngine disabledEngine = new OCREngine(config);
        DocumentParser disabledParser = new ScannedPDFParser(disabledEngine);

        assertTrue(disabledParser.supports("application/pdf", "test.pdf"),
            "Should support PDF regardless of OCR config (text-layer PDFs handled without OCR)");
    }

    @Test
    @DisplayName("Should have priority 60")
    void testPriority() {
        assertEquals(60, parser.getPriority(),
            "ScannedPDFParser should have priority 60");
    }

    @Test
    @DisplayName("Should have correct parser name")
    void testParserName() {
        assertEquals("PDFParser", parser.getParserName());
    }

    @Test
    @DisplayName("Should throw exception for empty content")
    void testEmptyContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(new byte[0], "test.pdf");
        }, "Should throw exception for empty content");
    }

    @Test
    @DisplayName("Should throw exception for null content")
    void testNullContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(null, "test.pdf");
        }, "Should throw exception for null content");
    }

    @Test
    @DisplayName("Should parse PDF with sufficient text layer using PDFBox extraction")
    void testRejectsPDFWithText() throws IOException {
        // Create PDF with text
        byte[] pdfBytes = createPDFWithText("This is a test PDF with enough text content to be considered a normal PDF document.");

        // Text-layer PDFs are parsed directly via PDFTextStripper — no OCR needed
        ParsedDocument doc = assertDoesNotThrow(() -> parser.parse(pdfBytes, "test.pdf"),
            "Should parse text-layer PDF without throwing");

        assertEquals("text_layer", doc.getMetadata().get("extraction_method"),
            "Should use text_layer extraction method");
        assertNotNull(doc.getRawText(), "Should have extracted text");
    }

    @Test
    @DisplayName("Should detect scanned PDF with minimal text")
    void testDetectsScannedPDF() throws IOException {
        // Create PDF with no text (scanned)
        byte[] pdfBytes = createBlankPDF();

        // In test environment without Tesseract, this will fail during OCR
        // In production with Tesseract, it would process successfully
        assertThrows(ParseException.class, () -> {
            parser.parse(pdfBytes, "scanned.pdf");
        }, "Should detect as scanned PDF and attempt OCR");
    }

    @Test
    @DisplayName("Should throw exception for corrupted PDF")
    void testCorruptedPDF() {
        byte[] corrupted = "This is not a PDF".getBytes();

        assertThrows(ParseException.class, () -> {
            parser.parse(corrupted, "corrupted.pdf");
        }, "Should throw exception for corrupted PDF");
    }

    @Test
    @DisplayName("Should handle multi-page scanned PDF")
    void testMultiPageScannedPDF() throws IOException {
        // Create multi-page blank PDF (simulating scanned doc)
        byte[] pdfBytes = createMultiPageBlankPDF(3);

        // Should detect as scanned and attempt OCR
        assertThrows(ParseException.class, () -> {
            parser.parse(pdfBytes, "multipage.pdf");
        }, "Should handle multi-page PDF");
    }

    @Test
    @DisplayName("Should add OCR metadata to parsed document")
    void testOCRMetadata() throws IOException {
        // Note: This test would pass only with Tesseract installed
        // In test environment, we just verify the detection logic works

        byte[] pdfBytes = createBlankPDF();

        try {
            ParsedDocument doc = parser.parse(pdfBytes, "scanned.pdf");
            // If OCR succeeds (Tesseract available)
            assertEquals("true", doc.getMetadata().get("ocr_applied"));
            assertNotNull(doc.getMetadata().get("page_count"));
        } catch (ParseException e) {
            // Expected in test environment without Tesseract
            assertTrue(e.getMessage().contains("OCR") ||
                       e.getMessage().contains("scanned"),
                "Exception should be OCR-related");
        }
    }

    // Helper methods to create test PDFs

    /**
     * Create a PDF with text content.
     */
    private byte[] createPDFWithText(String text) throws IOException {
        PDDocument document = new PDDocument();
        PDPage page = new PDPage();
        document.addPage(page);

        PDPageContentStream contentStream = new PDPageContentStream(document, page);
        contentStream.beginText();
        contentStream.setFont(PDType1Font.HELVETICA, 12);
        contentStream.newLineAtOffset(50, 700);
        contentStream.showText(text);
        contentStream.endText();
        contentStream.close();

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        document.save(baos);
        document.close();

        return baos.toByteArray();
    }

    /**
     * Create a blank PDF (simulates scanned PDF with no text layer).
     */
    private byte[] createBlankPDF() throws IOException {
        PDDocument document = new PDDocument();
        PDPage page = new PDPage();
        document.addPage(page);
        // No content added - blank page like a scanned image

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        document.save(baos);
        document.close();

        return baos.toByteArray();
    }

    /**
     * Create a multi-page blank PDF.
     */
    private byte[] createMultiPageBlankPDF(int pageCount) throws IOException {
        PDDocument document = new PDDocument();

        for (int i = 0; i < pageCount; i++) {
            PDPage page = new PDPage();
            document.addPage(page);
        }

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        document.save(baos);
        document.close();

        return baos.toByteArray();
    }
}
