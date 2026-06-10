package com.tiptech.dela.parser;

import com.tiptech.dela.parser.ParsedDocument.TableData;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.util.Arrays;
import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for ParsedDocument model.
 *
 * Tests:
 * - Text extraction
 * - Table handling
 * - Metadata management
 * - Markdown conversion
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("ParsedDocument Model Tests")
class ParsedDocumentTest {

    private ParsedDocument doc;

    @BeforeEach
    void setUp() {
        doc = new ParsedDocument();
    }

    @Test
    @DisplayName("Should initialize with empty collections")
    void testInitialization() {
        assertNotNull(doc.getTables(), "Tables list should be initialized");
        assertNotNull(doc.getImages(), "Images list should be initialized");
        assertNotNull(doc.getMetadata(), "Metadata map should be initialized");
        assertNotNull(doc.getStructure(), "Structure should be initialized");

        assertEquals(0, doc.getTables().size(), "Should have no tables initially");
        assertEquals(0, doc.getImages().size(), "Should have no images initially");
        assertEquals(0, doc.getMetadata().size(), "Should have no metadata initially");
    }

    @Test
    @DisplayName("Should store and retrieve raw text")
    void testRawText() {
        String testText = "This is test content.";
        doc.setRawText(testText);

        assertEquals(testText, doc.getRawText(), "Should return stored raw text");
    }

    @Test
    @DisplayName("Should add and retrieve metadata")
    void testMetadata() {
        doc.addMetadata("author", "John Doe");
        doc.addMetadata("title", "Test Document");

        assertEquals("John Doe", doc.getMetadata().get("author"));
        assertEquals("Test Document", doc.getMetadata().get("title"));
        assertEquals(2, doc.getMetadata().size());
    }

    @Test
    @DisplayName("Should add tables to document")
    void testAddTable() {
        TableData table = new TableData();
        table.setTitle("Test Table");

        doc.addTable(table);

        assertEquals(1, doc.getTables().size(), "Should have one table");
        assertEquals("Test Table", doc.getTables().get(0).getTitle());
    }

    @Test
    @DisplayName("Should generate full text from raw text only")
    void testGetFullTextWithoutTables() {
        doc.setRawText("Simple document content.");

        String fullText = doc.getFullText();

        assertEquals("Simple document content.", fullText);
    }

    @Test
    @DisplayName("Should generate full text combining raw text and tables")
    void testGetFullTextWithTables() {
        doc.setRawText("Document header.");

        TableData table = new TableData();
        table.setTitle("Sales Data");
        table.setHeaders(Arrays.asList("Product", "Price"));
        table.addRow(Arrays.asList("Widget", "$10"));
        table.addRow(Arrays.asList("Gadget", "$20"));

        doc.addTable(table);

        String fullText = doc.getFullText();

        assertTrue(fullText.contains("Document header."), "Should include raw text");
        assertTrue(fullText.contains("Sales Data"), "Should include table title");
        assertTrue(fullText.contains("Product"), "Should include table headers");
        assertTrue(fullText.contains("Widget"), "Should include table data");
    }

    @Test
    @DisplayName("TableData should convert to markdown format")
    void testTableMarkdownConversion() {
        TableData table = new TableData();
        table.setTitle("Test Table");
        table.setHeaders(Arrays.asList("Name", "Age", "City"));
        table.addRow(Arrays.asList("Alice", "30", "NYC"));
        table.addRow(Arrays.asList("Bob", "25", "LA"));

        String markdown = table.toMarkdown();

        // Verify markdown format
        assertTrue(markdown.contains("### Test Table"), "Should include title");
        assertTrue(markdown.contains("| Name | Age | City |"), "Should include headers");
        assertTrue(markdown.contains("| --- |"), "Should include separator");
        assertTrue(markdown.contains("| Alice | 30 | NYC |"), "Should include first row");
        assertTrue(markdown.contains("| Bob | 25 | LA |"), "Should include second row");
    }

    @Test
    @DisplayName("TableData should handle missing title")
    void testTableWithoutTitle() {
        TableData table = new TableData();
        table.setHeaders(Arrays.asList("Col1", "Col2"));
        table.addRow(Arrays.asList("A", "B"));

        String markdown = table.toMarkdown();

        assertFalse(markdown.contains("###"), "Should not include title heading");
        assertTrue(markdown.contains("| Col1 | Col2 |"), "Should include headers");
    }

    @Test
    @DisplayName("TableData should handle empty headers")
    void testTableWithoutHeaders() {
        TableData table = new TableData();
        table.addRow(Arrays.asList("A", "B"));
        table.addRow(Arrays.asList("C", "D"));

        String markdown = table.toMarkdown();

        assertFalse(markdown.contains("---"), "Should not include header separator");
        assertTrue(markdown.contains("| A | B |"), "Should include first row");
        assertTrue(markdown.contains("| C | D |"), "Should include second row");
    }

    @Test
    @DisplayName("Should handle document structure sections")
    void testDocumentStructure() {
        doc.getStructure().setType("spreadsheet");
        doc.getStructure().addSection("Sheet1");
        doc.getStructure().addSection("Sheet2");

        assertEquals("spreadsheet", doc.getStructure().getType());
        assertEquals(2, doc.getStructure().getSections().size());
        assertTrue(doc.getStructure().getSections().contains("Sheet1"));
        assertTrue(doc.getStructure().getSections().contains("Sheet2"));
    }

    @Test
    @DisplayName("Should handle empty full text gracefully")
    void testEmptyFullText() {
        String fullText = doc.getFullText();

        assertEquals("", fullText, "Should return empty string for empty document");
    }

    @Test
    @DisplayName("Should trim whitespace in full text")
    void testFullTextTrimming() {
        doc.setRawText("  Content with spaces  \n\n");

        String fullText = doc.getFullText();

        assertEquals("Content with spaces", fullText, "Should trim leading/trailing whitespace");
    }

    @Test
    @DisplayName("Should handle multiple tables in full text")
    void testMultipleTables() {
        doc.setRawText("Introduction");

        TableData table1 = new TableData();
        table1.setTitle("Table 1");
        table1.setHeaders(Arrays.asList("A"));
        table1.addRow(Arrays.asList("1"));

        TableData table2 = new TableData();
        table2.setTitle("Table 2");
        table2.setHeaders(Arrays.asList("B"));
        table2.addRow(Arrays.asList("2"));

        doc.addTable(table1);
        doc.addTable(table2);

        String fullText = doc.getFullText();

        assertTrue(fullText.contains("Table 1"), "Should include first table");
        assertTrue(fullText.contains("Table 2"), "Should include second table");
        assertTrue(fullText.indexOf("Table 1") < fullText.indexOf("Table 2"),
            "Tables should appear in order");
    }
}
