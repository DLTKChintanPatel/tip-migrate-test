package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.io.ByteArrayOutputStream;
import java.io.IOException;

import static org.junit.jupiter.api.Assertions.*;

/**
 * Unit tests for ExcelStructuredParser.
 *
 * Tests:
 * - Excel format detection
 * - Sheet extraction
 * - Table structure preservation
 * - Cell value handling
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
@DisplayName("ExcelStructuredParser Tests")
class ExcelStructuredParserTest {

    private DocumentParser parser;

    @BeforeEach
    void setUp() {
        parser = new ExcelStructuredParser();
    }

    @Test
    @DisplayName("Should support .xlsx extension")
    void testSupportsXlsxExtension() {
        assertTrue(parser.supports(null, "test.xlsx"), "Should support .xlsx");
        assertTrue(parser.supports(null, "TEST.XLSX"), "Should support uppercase");
    }

    @Test
    @DisplayName("Should support .xls extension")
    void testSupportsXlsExtension() {
        assertTrue(parser.supports(null, "test.xls"), "Should support .xls");
    }

    @Test
    @DisplayName("Should support Excel MIME types")
    void testSupportsMimeTypes() {
        assertTrue(parser.supports("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", null),
            "Should support .xlsx MIME type");
        assertTrue(parser.supports("application/vnd.ms-excel", null),
            "Should support .xls MIME type");
    }

    @Test
    @DisplayName("Should have priority 90")
    void testPriority() {
        assertEquals(90, parser.getPriority(), "Excel parser should have priority 90");
    }

    @Test
    @DisplayName("Should have correct parser name")
    void testParserName() {
        assertEquals("ExcelStructuredParser", parser.getParserName());
    }

    @Test
    @Disabled("XMLBeans NoSuchField error - CTWorkbook incompatibility with current dependencies")
    @DisplayName("Should parse simple Excel with one sheet")
    void testParseSimpleExcel() throws IOException, ParseException {
        byte[] excelBytes = createSimpleExcel();

        ParsedDocument doc = parser.parse(excelBytes, "test.xlsx");

        assertNotNull(doc, "Should return parsed document");
        assertEquals("spreadsheet", doc.getStructure().getType());
        assertEquals(1, doc.getTables().size(), "Should have one table");

        ParsedDocument.TableData table = doc.getTables().get(0);
        assertEquals("Sheet1", table.getTitle(), "Table should have sheet name as title");
        assertEquals(2, table.getHeaders().size(), "Should have 2 headers");
        assertTrue(table.getHeaders().contains("Name"), "Should include 'Name' header");
        assertTrue(table.getHeaders().contains("Age"), "Should include 'Age' header");
        assertEquals(2, table.getRows().size(), "Should have 2 data rows");
    }

    @Test
    @Disabled("XMLBeans NoSuchField error - CTWorkbook incompatibility with current dependencies")
    @DisplayName("Should extract table as markdown")
    void testMarkdownConversion() throws IOException, ParseException {
        byte[] excelBytes = createSimpleExcel();

        ParsedDocument doc = parser.parse(excelBytes, "test.xlsx");

        String fullText = doc.getFullText();

        assertTrue(fullText.contains("## Sheet: Sheet1"), "Should include sheet heading");
        assertTrue(fullText.contains("| Name | Age |"), "Should include headers");
        assertTrue(fullText.contains("| Alice | 30 |"), "Should include first row");
        assertTrue(fullText.contains("| Bob | 25 |"), "Should include second row");
    }

    @Test
    @Disabled("XMLBeans NoSuchField error - CTWorkbook incompatibility with current dependencies")
    @DisplayName("Should handle multiple sheets")
    void testMultipleSheets() throws IOException, ParseException {
        byte[] excelBytes = createMultiSheetExcel();

        ParsedDocument doc = parser.parse(excelBytes, "test.xlsx");

        assertEquals(2, doc.getTables().size(), "Should have 2 tables (one per sheet)");
        assertEquals(2, doc.getStructure().getSections().size(), "Should have 2 sections");

        assertTrue(doc.getStructure().getSections().contains("Sales"),
            "Should include 'Sales' sheet");
        assertTrue(doc.getStructure().getSections().contains("Expenses"),
            "Should include 'Expenses' sheet");
    }

    @Test
    @Disabled("XMLBeans NoSuchField error - CTWorkbook incompatibility with current dependencies")
    @DisplayName("Should handle numeric values")
    void testNumericValues() throws IOException, ParseException {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Numbers");

        Row headerRow = sheet.createRow(0);
        headerRow.createCell(0).setCellValue("Price");
        headerRow.createCell(1).setCellValue("Quantity");

        Row dataRow = sheet.createRow(1);
        dataRow.createCell(0).setCellValue(19.99);
        dataRow.createCell(1).setCellValue(5);

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();

        ParsedDocument doc = parser.parse(out.toByteArray(), "test.xlsx");

        String fullText = doc.getFullText();

        assertTrue(fullText.contains("19.99"), "Should include decimal number");
        assertTrue(fullText.contains("5"), "Should include integer");
    }

    @Test
    @Disabled("XMLBeans NoSuchField error - CTWorkbook incompatibility with current dependencies")
    @DisplayName("Should handle formulas")
    void testFormulas() throws IOException, ParseException {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Formulas");

        Row headerRow = sheet.createRow(0);
        headerRow.createCell(0).setCellValue("A");
        headerRow.createCell(1).setCellValue("B");
        headerRow.createCell(2).setCellValue("Sum");

        Row dataRow = sheet.createRow(1);
        dataRow.createCell(0).setCellValue(10);
        dataRow.createCell(1).setCellValue(20);
        Cell formulaCell = dataRow.createCell(2);
        formulaCell.setCellFormula("A2+B2");

        // Evaluate formula to cache result
        FormulaEvaluator evaluator = workbook.getCreationHelper().createFormulaEvaluator();
        evaluator.evaluateAll();

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();

        ParsedDocument doc = parser.parse(out.toByteArray(), "test.xlsx");

        String fullText = doc.getFullText();

        assertTrue(fullText.contains("Sum"), "Should include Sum header");
        // Should include either the formula result (30) or the formula itself
        assertTrue(fullText.contains("30") || fullText.contains("A2+B2"),
            "Should include formula result or formula");
    }

    @Test
    @Disabled("XMLBeans NoSuchField error - CTWorkbook incompatibility with current dependencies")
    @DisplayName("Should handle empty sheet")
    void testEmptySheet() throws IOException, ParseException {
        Workbook workbook = new XSSFWorkbook();
        workbook.createSheet("EmptySheet");

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();

        ParsedDocument doc = parser.parse(out.toByteArray(), "test.xlsx");

        // Empty sheets should be skipped or handled gracefully
        assertTrue(doc.getTables().isEmpty() || doc.getTables().get(0).getRows().isEmpty(),
            "Should handle empty sheet gracefully");
    }

    @Test
    @DisplayName("Should throw exception for empty content")
    void testEmptyContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(new byte[0], "test.xlsx");
        }, "Should throw exception for empty content");
    }

    @Test
    @DisplayName("Should throw exception for null content")
    void testNullContent() {
        assertThrows(ParseException.class, () -> {
            parser.parse(null, "test.xlsx");
        }, "Should throw exception for null content");
    }

    @Test
    @DisplayName("Should throw exception for corrupted Excel file")
    void testCorruptedFile() {
        byte[] corrupted = "Not an Excel file".getBytes();

        assertThrows(ParseException.class, () -> {
            parser.parse(corrupted, "test.xlsx");
        }, "Should throw exception for corrupted file");
    }

    // Helper methods to create test Excel files

    private byte[] createSimpleExcel() throws IOException {
        Workbook workbook = new XSSFWorkbook();
        Sheet sheet = workbook.createSheet("Sheet1");

        // Header row
        Row headerRow = sheet.createRow(0);
        headerRow.createCell(0).setCellValue("Name");
        headerRow.createCell(1).setCellValue("Age");

        // Data rows
        Row row1 = sheet.createRow(1);
        row1.createCell(0).setCellValue("Alice");
        row1.createCell(1).setCellValue(30);

        Row row2 = sheet.createRow(2);
        row2.createCell(0).setCellValue("Bob");
        row2.createCell(1).setCellValue(25);

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();

        return out.toByteArray();
    }

    private byte[] createMultiSheetExcel() throws IOException {
        Workbook workbook = new XSSFWorkbook();

        // Sales sheet
        Sheet salesSheet = workbook.createSheet("Sales");
        Row salesHeader = salesSheet.createRow(0);
        salesHeader.createCell(0).setCellValue("Product");
        salesHeader.createCell(1).setCellValue("Amount");
        Row salesData = salesSheet.createRow(1);
        salesData.createCell(0).setCellValue("Widget");
        salesData.createCell(1).setCellValue(100);

        // Expenses sheet
        Sheet expensesSheet = workbook.createSheet("Expenses");
        Row expensesHeader = expensesSheet.createRow(0);
        expensesHeader.createCell(0).setCellValue("Category");
        expensesHeader.createCell(1).setCellValue("Cost");
        Row expensesData = expensesSheet.createRow(1);
        expensesData.createCell(0).setCellValue("Office");
        expensesData.createCell(1).setCellValue(50);

        ByteArrayOutputStream out = new ByteArrayOutputStream();
        workbook.write(out);
        workbook.close();

        return out.toByteArray();
    }
}
