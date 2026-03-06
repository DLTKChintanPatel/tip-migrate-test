package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.nio.charset.StandardCharsets;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for TikaFallbackParser.
 *
 * Tests:
 * - Universal format support
 * - Text extraction
 * - Fallback behavior
 * - Error handling
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("TikaFallbackParser Tests")
class TikaFallbackParserTest {

    private DocumentParser parser;

    @BeforeEach
    void setUp() {
        parser = new TikaFallbackParser();
    }

    @Test
    @DisplayName("Should support all file types (universal fallback)")
    void testSupportsAll() {
        assertTrue(parser.supports("text/plain", "test.txt"), "Should support text");
        assertTrue(parser.supports("application/pdf", "test.pdf"), "Should support PDF");
        assertTrue(parser.supports("unknown/type", "test.xyz"), "Should support unknown types");
        assertTrue(parser.supports(null, null), "Should support null MIME and filename");
    }

    @Test
    @DisplayName("Should have priority 10 (lowest)")
    void testPriority() {
        assertEquals(10, parser.getPriority(), "Tika fallback should have lowest priority");
    }

    @Test
    @DisplayName("Should have correct parser name")
    void testParserName() {
        assertEquals("TikaFallbackParser", parser.getParserName());
    }

    @Test
    @DisplayName("Should parse plain text file")
    void testParsePlainText() throws ParseException {
        String textContent = "This is a simple text file.";
        byte[] content = textContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.txt");

        assertNotNull(doc, "Should return parsed document");
        assertEquals("document", doc.getStructure().getType());

        String extractedText = doc.getRawText();
        assertNotNull(extractedText, "Should extract text");
        assertTrue(extractedText.contains("simple text file"),
            "Should include original text content");
    }

    @Test
    @DisplayName("Should parse HTML and extract text")
    void testParseHtml() throws ParseException {
        String htmlContent = "<html><body><h1>Title</h1><p>Paragraph text</p></body></html>";
        byte[] content = htmlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.html");

        String extractedText = doc.getRawText();

        // Tika should strip HTML tags
        assertTrue(extractedText.contains("Title"), "Should extract title");
        assertTrue(extractedText.contains("Paragraph text"), "Should extract paragraph");
        assertFalse(extractedText.contains("<html>"), "Should not include HTML tags");
    }

    @Test
    @DisplayName("Should parse XML")
    void testParseXml() throws ParseException {
        String xmlContent = "<?xml version=\"1.0\"?><root><item>Value</item></root>";
        byte[] content = xmlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.xml");

        String extractedText = doc.getRawText();

        assertNotNull(extractedText, "Should extract text from XML");
        assertTrue(extractedText.length() > 0, "Should have non-empty text");
    }

    @Test
    @DisplayName("Should parse JSON")
    void testParseJson() throws ParseException {
        String jsonContent = "{\"name\": \"John\", \"age\": 30}";
        byte[] content = jsonContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.json");

        String extractedText = doc.getRawText();

        assertNotNull(extractedText, "Should extract text from JSON");
        // Tika may extract the structure or values
        assertTrue(extractedText.contains("John") || extractedText.contains("name"),
            "Should include JSON content");
    }

    @Test
    @DisplayName("Should throw exception for empty content")
    void testEmptyContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(new byte[0], "test.txt");
        }, "Should throw exception for empty content");
    }

    @Test
    @DisplayName("Should throw exception for null content")
    void testNullContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(null, "test.txt");
        }, "Should throw exception for null content");
    }

    @Test
    @DisplayName("Should throw exception when text extraction fails")
    void testNoExtractableText() {
        // Create content that has no extractable text
        byte[] imageOnlyContent = new byte[]{(byte) 0x89, 'P', 'N', 'G'}; // PNG header

        assertThrows(ParseException.class, () -> {
            parser.parse(imageOnlyContent, "test.png");
        }, "Should throw exception when no text can be extracted");
    }

    @Test
    @DisplayName("Should detect MIME type and add to metadata")
    void testMimeTypeDetection() throws ParseException {
        String htmlContent = "<html><body>Test</body></html>";
        byte[] content = htmlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.html");

        // Tika should detect MIME type
        String detectedType = doc.getMetadata().get("detectedMimeType");
        assertNotNull(detectedType, "Should detect MIME type");
    }

    @Test
    @DisplayName("Should handle large text files")
    void testLargeTextFile() throws ParseException {
        // Create a large text file (10KB)
        StringBuilder largeText = new StringBuilder();
        for (int i = 0; i < 1000; i++) {
            largeText.append("Line ").append(i).append(": This is test content.\n");
        }

        byte[] content = largeText.toString().getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "large.txt");

        String extractedText = doc.getRawText();

        assertNotNull(extractedText, "Should extract text from large file");
        assertTrue(extractedText.length() > 1000, "Should preserve most content");
        assertTrue(extractedText.contains("Line 0"), "Should include beginning");
        assertTrue(extractedText.contains("Line 999"), "Should include end");
    }

    @Test
    @DisplayName("Should trim extracted text")
    void testTextTrimming() throws ParseException {
        String textWithSpaces = "  \n\n  Content with spaces  \n\n  ";
        byte[] content = textWithSpaces.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.txt");

        String extractedText = doc.getRawText();

        assertEquals("Content with spaces", extractedText,
            "Should trim leading and trailing whitespace");
    }
}
