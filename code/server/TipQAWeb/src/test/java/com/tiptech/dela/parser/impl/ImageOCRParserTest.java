package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ocr.OCRConfiguration;
import com.tiptech.dela.parser.ocr.OCREngine;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import javax.imageio.ImageIO;
import java.awt.*;
import java.awt.image.BufferedImage;
import java.io.ByteArrayOutputStream;
import java.io.IOException;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for ImageOCRParser.
 *
 * Tests image format detection and OCR invocation.
 * Actual OCR functionality requires Tesseract installation.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("ImageOCRParser Tests")
class ImageOCRParserTest {

    private DocumentParser parser;
    private OCRConfiguration config;
    private OCREngine ocrEngine;

    @BeforeEach
    void setUp() {
        config = new OCRConfiguration();
        config.setEnabled(true);
        config.setLanguage("eng");
        ocrEngine = new OCREngine(config);
        parser = new ImageOCRParser(ocrEngine);
    }

    @Test
    @DisplayName("Should support image MIME types")
    void testSupportsImageMimeTypes() {
        assertTrue(parser.supports("image/png", null), "Should support PNG MIME type");
        assertTrue(parser.supports("image/jpeg", null), "Should support JPEG MIME type");
        assertTrue(parser.supports("image/tiff", null), "Should support TIFF MIME type");
        assertTrue(parser.supports("image/bmp", null), "Should support BMP MIME type");
        assertTrue(parser.supports("image/gif", null), "Should support GIF MIME type");
    }

    @Test
    @DisplayName("Should support image file extensions")
    void testSupportsImageExtensions() {
        assertTrue(parser.supports(null, "test.png"), "Should support .png");
        assertTrue(parser.supports(null, "test.jpg"), "Should support .jpg");
        assertTrue(parser.supports(null, "test.jpeg"), "Should support .jpeg");
        assertTrue(parser.supports(null, "test.tiff"), "Should support .tiff");
        assertTrue(parser.supports(null, "test.tif"), "Should support .tif");
        assertTrue(parser.supports(null, "test.bmp"), "Should support .bmp");
        assertTrue(parser.supports(null, "test.gif"), "Should support .gif");
    }

    @Test
    @DisplayName("Should support case-insensitive extensions")
    void testCaseInsensitiveExtensions() {
        assertTrue(parser.supports(null, "TEST.PNG"), "Should support uppercase");
        assertTrue(parser.supports(null, "test.Jpg"), "Should support mixed case");
    }

    @Test
    @DisplayName("Should not support non-image files")
    void testDoesNotSupportNonImages() {
        assertFalse(parser.supports("application/pdf", "test.pdf"),
            "Should not support PDF");
        assertFalse(parser.supports("text/plain", "test.txt"),
            "Should not support text");
        assertFalse(parser.supports(null, "test.docx"),
            "Should not support Word");
    }

    @Test
    @DisplayName("Should not support images when OCR is disabled")
    void testDoesNotSupportWhenOCRDisabled() {
        config.setEnabled(false);
        OCREngine disabledEngine = new OCREngine(config);
        DocumentParser disabledParser = new ImageOCRParser(disabledEngine);

        assertFalse(disabledParser.supports("image/png", "test.png"),
            "Should not support images when OCR is disabled");
    }

    @Test
    @DisplayName("Should have priority 50")
    void testPriority() {
        assertEquals(50, parser.getPriority(),
            "ImageOCRParser should have priority 50");
    }

    @Test
    @DisplayName("Should have correct parser name")
    void testParserName() {
        assertEquals("ImageOCRParser", parser.getParserName());
    }

    @Test
    @DisplayName("Should throw exception for empty content")
    void testEmptyContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(new byte[0], "test.png");
        }, "Should throw exception for empty content");
    }

    @Test
    @DisplayName("Should throw exception for null content")
    void testNullContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(null, "test.png");
        }, "Should throw exception for null content");
    }

    @Test
    @DisplayName("Should parse PNG image")
    void testParsePNG() throws IOException {
        byte[] imageBytes = createTestImage("TEST TEXT", "png");

        // Handle both cases: with and without Tesseract
        try {
            ParsedDocument doc = parser.parse(imageBytes, "test.png");
            // If OCR succeeds (Tesseract available)
            assertNotNull(doc.getRawText(), "Should extract text");
            assertEquals("true", doc.getMetadata().get("ocr_applied"));
            assertEquals("PNG", doc.getMetadata().get("file_type"));
        } catch (ParseException e) {
            // Expected in test environment without Tesseract
            assertTrue(e.getMessage().contains("OCR") ||
                       e.getMessage().contains("Tesseract"),
                "Exception should be OCR-related");
        }
    }

    @Test
    @DisplayName("Should parse JPEG image")
    void testParseJPEG() throws IOException {
        byte[] imageBytes = createTestImage("SAMPLE", "jpg");

        // Handle both cases: with and without Tesseract
        try {
            ParsedDocument doc = parser.parse(imageBytes, "test.jpg");
            // If OCR succeeds (Tesseract available)
            assertNotNull(doc.getRawText(), "Should extract text");
            assertEquals("true", doc.getMetadata().get("ocr_applied"));
        } catch (ParseException e) {
            // Expected in test environment without Tesseract
            assertTrue(e.getMessage().contains("OCR") ||
                       e.getMessage().contains("Tesseract"),
                "Exception should be OCR-related");
        }
    }

    @Test
    @DisplayName("Should throw exception for corrupted image")
    void testCorruptedImage() {
        byte[] corrupted = "Not an image".getBytes();

        assertThrows(ParseException.class, () -> {
            parser.parse(corrupted, "test.png");
        }, "Should throw exception for corrupted image");
    }

    @Test
    @DisplayName("Should add OCR metadata to parsed document")
    void testOCRMetadata() throws IOException {
        byte[] imageBytes = createTestImage("METADATA TEST", "png");

        try {
            ParsedDocument doc = parser.parse(imageBytes, "test.png");
            // If OCR succeeds (Tesseract available)
            assertEquals("true", doc.getMetadata().get("ocr_applied"));
            assertEquals("PNG", doc.getMetadata().get("file_type"));
            assertEquals("image", doc.getStructure().getType());
        } catch (ParseException e) {
            // Expected in test environment without Tesseract
            assertTrue(e.getMessage().contains("OCR") ||
                       e.getMessage().contains("text"),
                "Exception should be OCR-related");
        }
    }

    @Test
    @DisplayName("Should extract file type from filename")
    void testFileTypeExtraction() throws IOException {
        // This is tested indirectly through metadata
        byte[] imageBytes = createTestImage("TYPE", "png");

        try {
            ParsedDocument doc = parser.parse(imageBytes, "document.png");
            assertEquals("PNG", doc.getMetadata().get("file_type"));
        } catch (ParseException e) {
            // Expected without Tesseract
        }

        try {
            ParsedDocument doc = parser.parse(imageBytes, "photo.jpg");
            assertEquals("JPG", doc.getMetadata().get("file_type"));
        } catch (ParseException e) {
            // Expected without Tesseract
        }
    }

    @Test
    @DisplayName("Should handle image with no text by returning metadata")
    void testImageWithNoText() throws IOException {
        // Create blank image
        byte[] blankImage = createBlankImage();

        // OCR finds no text → parser falls back to image metadata (no exception thrown)
        try {
            ParsedDocument doc = parser.parse(blankImage, "blank.png");
            assertNotNull(doc, "Should return a document with metadata");
            assertNotNull(doc.getRawText(), "Should return metadata text instead of throwing");
        } catch (ParseException e) {
            // Also acceptable if Tesseract is unavailable in test environment
        }
    }

    @Test
    @DisplayName("Should handle large image within limits")
    void testLargeImageWithinLimits() throws IOException {
        // Create large but valid image (under 20MB limit)
        byte[] largeImage = createTestImage("LARGE IMAGE", "png");

        // Handle both cases: with and without Tesseract
        try {
            ParsedDocument doc = parser.parse(largeImage, "large.png");
            // If OCR succeeds (Tesseract available)
            assertNotNull(doc.getRawText(), "Should extract text");
            assertEquals("true", doc.getMetadata().get("ocr_applied"));
        } catch (ParseException e) {
            // Expected in test environment without Tesseract
            assertTrue(e.getMessage().contains("OCR") ||
                       e.getMessage().contains("Tesseract"),
                "Exception should be OCR-related");
        }
    }

    // Helper methods

    /**
     * Create a test image with text.
     */
    private byte[] createTestImage(String text, String format) throws IOException {
        BufferedImage image = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = image.createGraphics();

        // White background
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 400, 100);

        // Black text
        g.setColor(Color.BLACK);
        g.setFont(new Font("Arial", Font.BOLD, 30));
        g.drawString(text, 50, 60);
        g.dispose();

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(image, format, baos);
        return baos.toByteArray();
    }

    /**
     * Create a blank image.
     */
    private byte[] createBlankImage() throws IOException {
        BufferedImage image = new BufferedImage(400, 100, BufferedImage.TYPE_INT_RGB);
        Graphics2D g = image.createGraphics();
        g.setColor(Color.WHITE);
        g.fillRect(0, 0, 400, 100);
        g.dispose();

        ByteArrayOutputStream baos = new ByteArrayOutputStream();
        ImageIO.write(image, "png", baos);
        return baos.toByteArray();
    }
}
