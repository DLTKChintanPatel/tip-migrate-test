package com.tiptech.dela.parser;

/**
 * Interface for document parsers that extract structured content from various file formats.
 *
 * Each parser implementation handles specific file types and returns a unified ParsedDocument model.
 * Parsers are registered in ParserRegistry and selected based on MIME type and file extension.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public interface DocumentParser {

    /**
     * Check if this parser supports the given file type.
     *
     * @param mimeType MIME type of the file (e.g., "application/pdf", "message/rfc822")
     * @param fileName Original file name with extension (e.g., "report.xlsx", "email.eml")
     * @return true if this parser can handle the file, false otherwise
     */
    boolean supports(String mimeType, String fileName);

    /**
     * Parse the document content and extract structured data.
     *
     * @param content Raw file bytes
     * @param fileName Original file name (used for context and debugging)
     * @return ParsedDocument containing extracted text, tables, metadata, etc.
     * @throws ParseException if parsing fails due to corruption, unsupported features, etc.
     */
    ParsedDocument parse(byte[] content, String fileName) throws ParseException;

    /**
     * Get the priority of this parser (higher = preferred).
     * When multiple parsers support the same format, the one with highest priority is used.
     *
     * Priority levels:
     * - 100: Email parsers (critical business documents)
     * - 90: Structured data parsers (Excel with tables)
     * - 80: Office document parsers (Word, PowerPoint)
     * - 70: PDF parsers (with OCR if needed)
     * - 50: Image parsers (with OCR)
     * - 10: Fallback parsers (Apache Tika)
     *
     * @return priority value (0-100)
     */
    int getPriority();

    /**
     * Get the name of this parser for logging and debugging.
     *
     * @return parser name (e.g., "EmailParser", "ExcelStructuredParser")
     */
    String getParserName();
}
