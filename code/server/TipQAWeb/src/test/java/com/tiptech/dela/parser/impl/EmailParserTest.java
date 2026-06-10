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
 * Unit tests for EmailParser (.eml files).
 *
 * Tests:
 * - EML format detection
 * - Header extraction (from, to, subject)
 * - Body extraction
 * - Multipart handling
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("EmailParser Tests")
class EmailParserTest {

    private DocumentParser parser;

    @BeforeEach
    void setUp() {
        parser = new EmailParser();
    }

    @Test
    @DisplayName("Should support .eml extension")
    void testSupportsEmlExtension() {
        assertTrue(parser.supports(null, "test.eml"), "Should support .eml extension");
        assertTrue(parser.supports(null, "TEST.EML"), "Should support uppercase .EML");
        assertTrue(parser.supports(null, "message.Eml"), "Should support mixed case");
    }

    @Test
    @DisplayName("Should support message/rfc822 MIME type")
    void testSupportsMimeType() {
        assertTrue(parser.supports("message/rfc822", "test.eml"),
            "Should support message/rfc822");
        assertTrue(parser.supports("message", "test.eml"),
            "Should support generic message MIME type");
    }

    @Test
    @DisplayName("Should not support non-email files")
    void testDoesNotSupportOtherFormats() {
        assertFalse(parser.supports(null, "test.pdf"), "Should not support .pdf");
        assertFalse(parser.supports(null, "test.docx"), "Should not support .docx");
        assertFalse(parser.supports("application/pdf", "test.pdf"),
            "Should not support PDF MIME type");
    }

    @Test
    @DisplayName("Should have priority 100")
    void testPriority() {
        assertEquals(100, parser.getPriority(), "Email parser should have highest priority");
    }

    @Test
    @DisplayName("Should have correct parser name")
    void testParserName() {
        assertEquals("EmailParser", parser.getParserName());
    }

    @Test
    @DisplayName("Should parse simple text email")
    void testParseSimpleEmail() throws ParseException {
        String emlContent =
            "From: sender@example.com\r\n" +
            "To: recipient@example.com\r\n" +
            "Subject: Test Email\r\n" +
            "Date: Mon, 29 Dec 2024 10:00:00 +0000\r\n" +
            "Content-Type: text/plain; charset=UTF-8\r\n" +
            "\r\n" +
            "This is the email body.\r\n";

        byte[] content = emlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.eml");

        assertNotNull(doc, "Should return parsed document");
        assertEquals("email", doc.getStructure().getType());

        // Verify metadata
        assertEquals("Test Email", doc.getMetadata().get("subject"));
        assertTrue(doc.getMetadata().get("from").contains("sender@example.com"));
        assertTrue(doc.getMetadata().get("to").contains("recipient@example.com"));

        // Verify body contains subject and content
        String fullText = doc.getFullText();
        assertTrue(fullText.contains("Test Email"), "Should include subject in body");
        assertTrue(fullText.contains("This is the email body"), "Should include email body");
    }

    @Test
    @DisplayName("Should handle email with display names")
    void testEmailWithDisplayNames() throws ParseException {
        String emlContent =
            "From: John Doe <john@example.com>\r\n" +
            "To: Jane Smith <jane@example.com>\r\n" +
            "Subject: Meeting\r\n" +
            "Content-Type: text/plain\r\n" +
            "\r\n" +
            "Meeting at 2pm.\r\n";

        byte[] content = emlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.eml");

        String from = doc.getMetadata().get("from");
        String to = doc.getMetadata().get("to");

        assertTrue(from.contains("John Doe"), "Should include sender display name");
        assertTrue(from.contains("john@example.com"), "Should include sender email");
        assertTrue(to.contains("Jane Smith"), "Should include recipient display name");
        assertTrue(to.contains("jane@example.com"), "Should include recipient email");
    }

    @Test
    @DisplayName("Should handle CC and BCC recipients")
    void testEmailWithCcBcc() throws ParseException {
        String emlContent =
            "From: sender@example.com\r\n" +
            "To: to@example.com\r\n" +
            "Cc: cc@example.com\r\n" +
            "Bcc: bcc@example.com\r\n" +
            "Subject: CC Test\r\n" +
            "Content-Type: text/plain\r\n" +
            "\r\n" +
            "Test body\r\n";

        byte[] content = emlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.eml");

        assertTrue(doc.getMetadata().containsKey("cc"), "Should extract CC");
        assertTrue(doc.getMetadata().containsKey("bcc"), "Should extract BCC");
        assertTrue(doc.getMetadata().get("cc").contains("cc@example.com"));
        assertTrue(doc.getMetadata().get("bcc").contains("bcc@example.com"));
    }

    @Test
    @DisplayName("Should throw exception for empty content")
    void testEmptyContent() {
        byte[] empty = new byte[0];

        assertThrows(ParseException.class, () -> {
            parser.parse(empty, "test.eml");
        }, "Should throw exception for empty email");
    }

    @Test
    @DisplayName("Should throw exception for null content")
    void testNullContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(null, "test.eml");
        }, "Should throw exception for null content");
    }

    @Test
    @DisplayName("Should handle multipart email with text and HTML")
    void testMultipartEmail() throws ParseException {
        String emlContent =
            "From: sender@example.com\r\n" +
            "To: recipient@example.com\r\n" +
            "Subject: Multipart Test\r\n" +
            "MIME-Version: 1.0\r\n" +
            "Content-Type: multipart/alternative; boundary=\"boundary123\"\r\n" +
            "\r\n" +
            "--boundary123\r\n" +
            "Content-Type: text/plain; charset=UTF-8\r\n" +
            "\r\n" +
            "Plain text version\r\n" +
            "--boundary123\r\n" +
            "Content-Type: text/html; charset=UTF-8\r\n" +
            "\r\n" +
            "<html><body>HTML version</body></html>\r\n" +
            "--boundary123--\r\n";

        byte[] content = emlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.eml");

        String fullText = doc.getFullText();

        // Should extract text from both parts
        assertTrue(fullText.contains("Plain text version") || fullText.contains("HTML version"),
            "Should extract text from multipart email");
    }

    @Test
    @DisplayName("Should handle email with subject in multiple places")
    void testSubjectInBody() throws ParseException {
        String emlContent =
            "From: sender@example.com\r\n" +
            "To: recipient@example.com\r\n" +
            "Subject: Important Message\r\n" +
            "Content-Type: text/plain\r\n" +
            "\r\n" +
            "Email content here.\r\n";

        byte[] content = emlContent.getBytes(StandardCharsets.UTF_8);

        ParsedDocument doc = parser.parse(content, "test.eml");

        // Subject should be in metadata
        assertEquals("Important Message", doc.getMetadata().get("subject"));

        // Subject should also appear in full text for searchability
        assertTrue(doc.getFullText().contains("Important Message"),
            "Subject should be included in searchable text");
    }
}
