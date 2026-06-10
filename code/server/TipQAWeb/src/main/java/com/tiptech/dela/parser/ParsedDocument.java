package com.tiptech.dela.parser;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Unified document model containing extracted content from any file format.
 *
 * This model supports:
 * - Plain text extraction (for basic search)
 * - Structured tables (Excel, Word tables)
 * - Embedded images (for future OCR)
 * - Metadata (author, title, dates)
 * - Document structure (sections, sheets, slides)
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class ParsedDocument {

    private String rawText;
    private List<TableData> tables;
    private List<ImageData> images;
    private Map<String, String> metadata;
    private DocumentStructure structure;

    public ParsedDocument() {
        this.tables = new ArrayList<>();
        this.images = new ArrayList<>();
        this.metadata = new HashMap<>();
        this.structure = new DocumentStructure();
    }

    // Getters and Setters

    public String getRawText() {
        return rawText;
    }

    public void setRawText(String rawText) {
        this.rawText = rawText;
    }

    public List<TableData> getTables() {
        return tables;
    }

    public void setTables(List<TableData> tables) {
        this.tables = tables;
    }

    public void addTable(TableData table) {
        this.tables.add(table);
    }

    public List<ImageData> getImages() {
        return images;
    }

    public void setImages(List<ImageData> images) {
        this.images = images;
    }

    public void addImage(ImageData image) {
        this.images.add(image);
    }

    public Map<String, String> getMetadata() {
        return metadata;
    }

    public void setMetadata(Map<String, String> metadata) {
        this.metadata = metadata;
    }

    public void addMetadata(String key, String value) {
        this.metadata.put(key, value);
    }

    public DocumentStructure getStructure() {
        return structure;
    }

    public void setStructure(DocumentStructure structure) {
        this.structure = structure;
    }

    /**
     * Get full text content including tables formatted as markdown.
     * This is the primary text used for chunking and embedding.
     *
     * @return formatted text content
     */
    public String getFullText() {
        StringBuilder fullText = new StringBuilder();

        // Add raw text
        if (rawText != null && !rawText.isEmpty()) {
            fullText.append(rawText).append("\n\n");
        }

        // Add tables as markdown
        for (TableData table : tables) {
            fullText.append(table.toMarkdown()).append("\n\n");
        }

        return fullText.toString().trim();
    }

    /**
     * Nested class representing a table with rows and columns.
     */
    public static class TableData {
        private String title;
        private List<List<String>> rows;
        private List<String> headers;

        public TableData() {
            this.rows = new ArrayList<>();
            this.headers = new ArrayList<>();
        }

        public String getTitle() {
            return title;
        }

        public void setTitle(String title) {
            this.title = title;
        }

        public List<List<String>> getRows() {
            return rows;
        }

        public void setRows(List<List<String>> rows) {
            this.rows = rows;
        }

        public void addRow(List<String> row) {
            this.rows.add(row);
        }

        public List<String> getHeaders() {
            return headers;
        }

        public void setHeaders(List<String> headers) {
            this.headers = headers;
        }

        /**
         * Convert table to markdown format for embedding.
         *
         * @return markdown representation
         */
        public String toMarkdown() {
            StringBuilder md = new StringBuilder();

            if (title != null && !title.isEmpty()) {
                md.append("### ").append(title).append("\n\n");
            }

            if (!headers.isEmpty()) {
                md.append("| ").append(String.join(" | ", headers)).append(" |\n");
                md.append("|").append(" --- |".repeat(headers.size())).append("\n");
            }

            for (List<String> row : rows) {
                md.append("| ").append(String.join(" | ", row)).append(" |\n");
            }

            return md.toString();
        }
    }

    /**
     * Nested class representing an embedded image (for future OCR).
     */
    public static class ImageData {
        private String name;
        private byte[] data;
        private String format; // "PNG", "JPEG", etc.

        public String getName() {
            return name;
        }

        public void setName(String name) {
            this.name = name;
        }

        public byte[] getData() {
            return data;
        }

        public void setData(byte[] data) {
            this.data = data;
        }

        public String getFormat() {
            return format;
        }

        public void setFormat(String format) {
            this.format = format;
        }
    }

    /**
     * Nested class representing document structure (sections, sheets, slides).
     */
    public static class DocumentStructure {
        private String type; // "email", "spreadsheet", "document", "presentation"
        private List<String> sections; // Sheet names, section titles, slide titles

        public DocumentStructure() {
            this.sections = new ArrayList<>();
        }

        public String getType() {
            return type;
        }

        public void setType(String type) {
            this.type = type;
        }

        public List<String> getSections() {
            return sections;
        }

        public void setSections(List<String> sections) {
            this.sections = sections;
        }

        public void addSection(String section) {
            this.sections.add(section);
        }
    }
}
