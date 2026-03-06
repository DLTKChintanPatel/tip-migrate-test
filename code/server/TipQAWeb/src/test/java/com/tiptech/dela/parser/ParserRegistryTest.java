package com.tiptech.dela.parser;

import com.tiptech.dela.parser.impl.EmailParser;
import com.tiptech.dela.parser.impl.ExcelStructuredParser;
import com.tiptech.dela.parser.impl.MsgParser;
import com.tiptech.dela.parser.impl.TikaFallbackParser;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for ParserRegistry.
 *
 * Tests:
 * - Parser registration
 * - Priority-based selection
 * - Format detection
 * - Fallback behavior
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("ParserRegistry Tests")
class ParserRegistryTest {

    private ParserRegistry registry;

    @BeforeEach
    void setUp() {
        registry = new ParserRegistry();

        // Register parsers in random order to test priority sorting
        registry.registerParser(new TikaFallbackParser());
        registry.registerParser(new EmailParser());
        registry.registerParser(new ExcelStructuredParser());
        registry.registerParser(new MsgParser());
    }

    @Test
    @DisplayName("Should register all parsers")
    void testParserRegistration() {
        // Verify all 4 parsers are registered
        assertEquals(4, registry.getParserCount(), "Should have 4 registered parsers");

        List<DocumentParser> parsers = registry.getRegisteredParsers();
        assertEquals(4, parsers.size(), "Should return all registered parsers");
    }

    @Test
    @DisplayName("Should sort parsers by priority (highest first)")
    void testPrioritySorting() {
        List<DocumentParser> parsers = registry.getRegisteredParsers();

        // Verify parsers are sorted by priority (descending)
        // Expected order: EmailParser(100), MsgParser(100), ExcelParser(90), TikaFallback(10)
        assertTrue(parsers.get(0).getPriority() >= parsers.get(1).getPriority(),
            "First parser should have higher or equal priority");
        assertTrue(parsers.get(1).getPriority() >= parsers.get(2).getPriority(),
            "Second parser should have higher or equal priority");
        assertTrue(parsers.get(2).getPriority() >= parsers.get(3).getPriority(),
            "Third parser should have higher or equal priority");

        // Last parser should be fallback with lowest priority
        assertEquals("TikaFallbackParser", parsers.get(3).getParserName(),
            "Last parser should be TikaFallbackParser");
        assertEquals(10, parsers.get(3).getPriority(),
            "TikaFallbackParser should have priority 10");
    }

    @Test
    @DisplayName("Should select EmailParser for .eml files")
    void testEmailParserSelection() {
        DocumentParser parser = registry.findParser("message/rfc822", "test.eml");

        assertNotNull(parser, "Should find a parser for .eml files");
        assertEquals("EmailParser", parser.getParserName(),
            "Should select EmailParser for .eml files");
        assertEquals(100, parser.getPriority(),
            "EmailParser should have highest priority");
    }

    @Test
    @DisplayName("Should select MsgParser for .msg files")
    void testMsgParserSelection() {
        DocumentParser parser = registry.findParser("application/vnd.ms-outlook", "test.msg");

        assertNotNull(parser, "Should find a parser for .msg files");
        assertEquals("MsgParser", parser.getParserName(),
            "Should select MsgParser for .msg files");
        assertEquals(100, parser.getPriority(),
            "MsgParser should have highest priority");
    }

    @Test
    @DisplayName("Should select ExcelStructuredParser for .xlsx files")
    void testExcelParserSelection() {
        DocumentParser parser = registry.findParser(
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
            "test.xlsx"
        );

        assertNotNull(parser, "Should find a parser for .xlsx files");
        assertEquals("ExcelStructuredParser", parser.getParserName(),
            "Should select ExcelStructuredParser for .xlsx files");
        assertEquals(90, parser.getPriority(),
            "ExcelStructuredParser should have priority 90");
    }

    @Test
    @DisplayName("Should select TikaFallbackParser for .docx files")
    void testTikaFallbackSelection() {
        DocumentParser parser = registry.findParser(
            "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
            "test.docx"
        );

        assertNotNull(parser, "Should find a parser for .docx files");
        assertEquals("TikaFallbackParser", parser.getParserName(),
            "Should select TikaFallbackParser for .docx files");
    }

    @Test
    @DisplayName("Should select parser by file extension when MIME type is null")
    void testFileExtensionFallback() {
        DocumentParser parser = registry.findParser(null, "test.eml");

        assertNotNull(parser, "Should find parser by file extension alone");
        assertEquals("EmailParser", parser.getParserName(),
            "Should select EmailParser based on .eml extension");
    }

    @Test
    @DisplayName("Should select parser by MIME type when filename is null")
    void testMimeTypeFallback() {
        DocumentParser parser = registry.findParser("message/rfc822", null);

        assertNotNull(parser, "Should find parser by MIME type alone");
        assertEquals("EmailParser", parser.getParserName(),
            "Should select EmailParser based on MIME type");
    }

    @Test
    @DisplayName("Should return null for completely unknown format")
    void testUnknownFormat() {
        // Create registry with only specialized parsers (no fallback)
        ParserRegistry specializedRegistry = new ParserRegistry();
        specializedRegistry.registerParser(new EmailParser());
        specializedRegistry.registerParser(new ExcelStructuredParser());

        DocumentParser parser = specializedRegistry.findParser(
            "application/x-unknown",
            "unknown.xyz"
        );

        assertNull(parser, "Should return null for unknown format without fallback parser");
    }

    @Test
    @DisplayName("Should throw ParseException when no parser available")
    void testParseWithoutParser() {
        ParserRegistry emptyRegistry = new ParserRegistry();

        assertThrows(ParseException.class, () -> {
            emptyRegistry.parse(new byte[10], "unknown/type", "test.xyz");
        }, "Should throw ParseException when no parser is available");
    }

    @Test
    @DisplayName("Should handle case-insensitive file extensions")
    void testCaseInsensitiveExtensions() {
        DocumentParser parser1 = registry.findParser(null, "test.EML");
        DocumentParser parser2 = registry.findParser(null, "test.Eml");
        DocumentParser parser3 = registry.findParser(null, "test.eml");

        assertNotNull(parser1, "Should handle uppercase extension");
        assertNotNull(parser2, "Should handle mixed case extension");
        assertNotNull(parser3, "Should handle lowercase extension");

        assertEquals("EmailParser", parser1.getParserName());
        assertEquals("EmailParser", parser2.getParserName());
        assertEquals("EmailParser", parser3.getParserName());
    }

    @Test
    @DisplayName("Should handle null parser in registration")
    void testNullParserRegistration() {
        assertThrows(IllegalArgumentException.class, () -> {
            registry.registerParser(null);
        }, "Should throw IllegalArgumentException when registering null parser");
    }

    @Test
    @DisplayName("Should handle empty content in parse")
    void testEmptyContentParse() {
        assertThrows(ParseException.class, () -> {
            registry.parse(new byte[0], "text/plain", "test.txt");
        }, "Should throw ParseException for empty content");
    }

    @Test
    @DisplayName("Should handle null content in parse")
    void testNullContentParse() {
        assertThrows(ParseException.class, () -> {
            registry.parse(null, "text/plain", "test.txt");
        }, "Should throw ParseException for null content");
    }
}
