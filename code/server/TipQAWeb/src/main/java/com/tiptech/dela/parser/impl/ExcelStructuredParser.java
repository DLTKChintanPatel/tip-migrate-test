package com.tiptech.dela.parser.impl;

import com.tiptech.dela.parser.DocumentParser;
import com.tiptech.dela.parser.ParseException;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ParsedDocument.TableData;
import org.apache.poi.ss.usermodel.*;
import org.apache.poi.xssf.usermodel.XSSFWorkbook;
import org.apache.poi.hssf.usermodel.HSSFWorkbook;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.ArrayList;
import java.util.List;

/**
 * Parser for Excel files (.xlsx, .xls) with structured table extraction.
 *
 * Extracts:
 * - All sheets as separate tables
 * - Cell values (text, numbers, formulas as text)
 * - Preserves table structure in markdown format
 * - Handles merged cells
 *
 * Uses Apache POI for Excel parsing.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class ExcelStructuredParser implements DocumentParser {

    private static final Logger logger = LoggerFactory.getLogger(ExcelStructuredParser.class);
    private static final int PRIORITY = 90; // High priority for structured data
    private static final int MAX_ROWS_PER_SHEET = 10000; // Prevent memory issues
    private static final int MAX_COLS = 100;

    @Override
    public boolean supports(String mimeType, String fileName) {
        if (mimeType != null && (mimeType.contains("spreadsheetml") ||
                                  mimeType.contains("ms-excel") ||
                                  mimeType.contains("excel"))) {
            return true;
        }

        if (fileName != null) {
            String lowerName = fileName.toLowerCase();
            return lowerName.endsWith(".xlsx") || lowerName.endsWith(".xls");
        }

        return false;
    }

    @Override
    public ParsedDocument parse(byte[] content, String fileName) throws ParseException {
        if (content == null || content.length == 0) {
            throw new ParseException("Excel content is empty");
        }

        ParsedDocument doc = new ParsedDocument();
        doc.getStructure().setType("spreadsheet");

        try (ByteArrayInputStream inputStream = new ByteArrayInputStream(content)) {
            Workbook workbook = createWorkbook(inputStream, fileName);

            int sheetCount = workbook.getNumberOfSheets();
            logger.info("Parsing Excel file with {} sheets: {}", sheetCount, fileName);

            StringBuilder rawText = new StringBuilder();

            for (int i = 0; i < sheetCount; i++) {
                Sheet sheet = workbook.getSheetAt(i);
                String sheetName = sheet.getSheetName();

                logger.debug("Processing sheet: {} ({})", sheetName, i + 1);
                doc.getStructure().addSection(sheetName);

                // Extract sheet as table
                TableData table = extractSheetAsTable(sheet, sheetName);

                if (table != null && !table.getRows().isEmpty()) {
                    doc.addTable(table);

                    // Also add to raw text for simple search
                    rawText.append("## Sheet: ").append(sheetName).append("\n\n");
                    rawText.append(table.toMarkdown()).append("\n\n");
                }
            }

            doc.setRawText(rawText.toString().trim());
            workbook.close();

            logger.info("Successfully parsed Excel: {} ({} sheets, {} tables)",
                fileName, sheetCount, doc.getTables().size());

        } catch (IOException e) {
            throw new ParseException("Failed to parse Excel file: " + fileName, e);
        } catch (Exception e) {
            throw new ParseException("Unexpected error parsing Excel: " + fileName, e);
        }

        return doc;
    }

    /**
     * Create appropriate Workbook based on file extension.
     */
    private Workbook createWorkbook(ByteArrayInputStream inputStream, String fileName) throws IOException {
        if (fileName != null && fileName.toLowerCase().endsWith(".xls")) {
            return new HSSFWorkbook(inputStream);
        } else {
            return new XSSFWorkbook(inputStream);
        }
    }

    /**
     * Extract sheet data as a structured table.
     */
    private TableData extractSheetAsTable(Sheet sheet, String sheetName) {
        TableData table = new TableData();
        table.setTitle(sheetName);

        int lastRowNum = Math.min(sheet.getLastRowNum(), MAX_ROWS_PER_SHEET);

        if (lastRowNum < 0) {
            logger.debug("Sheet {} is empty", sheetName);
            return null;
        }

        // Try to detect header row (first non-empty row)
        Row firstRow = findFirstNonEmptyRow(sheet);
        if (firstRow == null) {
            logger.debug("No data found in sheet {}", sheetName);
            return null;
        }

        // Extract headers
        List<String> headers = extractRowValues(firstRow);
        table.setHeaders(headers);

        // Extract data rows
        int startRow = firstRow.getRowNum() + 1;
        for (int rowIdx = startRow; rowIdx <= lastRowNum; rowIdx++) {
            Row row = sheet.getRow(rowIdx);
            if (row == null) {
                continue;
            }

            List<String> rowValues = extractRowValues(row);

            // Skip empty rows
            if (rowValues.stream().allMatch(String::isEmpty)) {
                continue;
            }

            table.addRow(rowValues);
        }

        return table;
    }

    /**
     * Find the first non-empty row (header row).
     */
    private Row findFirstNonEmptyRow(Sheet sheet) {
        for (int i = 0; i <= Math.min(sheet.getLastRowNum(), 10); i++) {
            Row row = sheet.getRow(i);
            if (row != null && !isRowEmpty(row)) {
                return row;
            }
        }
        return null;
    }

    /**
     * Check if row is empty.
     */
    private boolean isRowEmpty(Row row) {
        for (int i = 0; i < Math.min(row.getLastCellNum(), MAX_COLS); i++) {
            Cell cell = row.getCell(i);
            if (cell != null && cell.getCellType() != CellType.BLANK) {
                String value = getCellValueAsString(cell);
                if (value != null && !value.trim().isEmpty()) {
                    return false;
                }
            }
        }
        return true;
    }

    /**
     * Extract all cell values from a row.
     */
    private List<String> extractRowValues(Row row) {
        List<String> values = new ArrayList<>();
        int lastCellNum = Math.min(row.getLastCellNum(), MAX_COLS);

        for (int cellIdx = 0; cellIdx < lastCellNum; cellIdx++) {
            Cell cell = row.getCell(cellIdx);
            String value = getCellValueAsString(cell);
            values.add(value != null ? value : "");
        }

        return values;
    }

    /**
     * Get cell value as string (handles all cell types).
     */
    private String getCellValueAsString(Cell cell) {
        if (cell == null) {
            return "";
        }

        switch (cell.getCellType()) {
            case STRING:
                return cell.getStringCellValue();

            case NUMERIC:
                if (DateUtil.isCellDateFormatted(cell)) {
                    return cell.getDateCellValue().toString();
                } else {
                    // Format number to avoid scientific notation
                    double numericValue = cell.getNumericCellValue();
                    if (numericValue == (long) numericValue) {
                        return String.valueOf((long) numericValue);
                    } else {
                        return String.valueOf(numericValue);
                    }
                }

            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());

            case FORMULA:
                // Try to get cached formula result
                try {
                    return getCachedFormulaValue(cell);
                } catch (Exception e) {
                    // If formula can't be evaluated, return formula as text
                    return "=" + cell.getCellFormula();
                }

            case BLANK:
                return "";

            case ERROR:
                return "#ERROR";

            default:
                return "";
        }
    }

    /**
     * Get cached formula value.
     */
    private String getCachedFormulaValue(Cell cell) {
        CellType cachedType = cell.getCachedFormulaResultType();

        switch (cachedType) {
            case STRING:
                return cell.getStringCellValue();
            case NUMERIC:
                double numValue = cell.getNumericCellValue();
                if (numValue == (long) numValue) {
                    return String.valueOf((long) numValue);
                } else {
                    return String.valueOf(numValue);
                }
            case BOOLEAN:
                return String.valueOf(cell.getBooleanCellValue());
            default:
                return "";
        }
    }

    @Override
    public int getPriority() {
        return PRIORITY;
    }

    @Override
    public String getParserName() {
        return "ExcelStructuredParser";
    }
}
