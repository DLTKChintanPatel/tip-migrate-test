package com.tiptech.dela.parser;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import java.util.ArrayList;
import java.util.Comparator;
import java.util.List;

/**
 * Central registry for document parsers.
 *
 * Manages all available parsers and selects the best one based on:
 * 1. Format support (MIME type + file extension)
 * 2. Parser priority (higher priority = preferred)
 *
 * Thread-safe singleton pattern for Spring bean injection.
 *
 * @author Ramesh
 * @version 1.0.0
 * @since 2024-12-29
 */
public class ParserRegistry {

    private static final Logger logger = LoggerFactory.getLogger(ParserRegistry.class);

    private final List<DocumentParser> parsers;

    public ParserRegistry() {
        this.parsers = new ArrayList<>();
    }

    /**
     * Constructor with initial list of parsers (for Spring bean injection).
     *
     * @param parsers list of parsers to register
     */
    public ParserRegistry(List<DocumentParser> parsers) {
        this.parsers = new ArrayList<>();
        if (parsers != null) {
            for (DocumentParser parser : parsers) {
                registerParser(parser);
            }
        }
    }

    /**
     * Register a new parser.
     *
     * @param parser parser to register
     */
    public void registerParser(DocumentParser parser) {
        if (parser == null) {
            throw new IllegalArgumentException("Parser cannot be null");
        }

        parsers.add(parser);
        logger.info("Registered parser: {} (priority: {})", parser.getParserName(), parser.getPriority());

        // Sort parsers by priority (descending) after each registration
        parsers.sort(Comparator.comparingInt(DocumentParser::getPriority).reversed());
    }

    /**
     * Find the best parser for the given file.
     *
     * Selection logic:
     * 1. Filter parsers that support the file (MIME type + extension)
     * 2. Return the one with highest priority
     * 3. Return null if no parser supports the file
     *
     * @param mimeType MIME type of the file
     * @param fileName file name with extension
     * @return best matching parser, or null if none found
     */
    public DocumentParser findParser(String mimeType, String fileName) {
        logger.debug("Finding parser for: {} (MIME: {})", fileName, mimeType);

        for (DocumentParser parser : parsers) {
            if (parser.supports(mimeType, fileName)) {
                logger.info("Selected parser: {} for {} (priority: {})",
                    parser.getParserName(), fileName, parser.getPriority());
                return parser;
            }
        }

        logger.warn("No parser found for: {} (MIME: {})", fileName, mimeType);
        return null;
    }

    /**
     * Parse a document using the best available parser.
     *
     * @param content file bytes
     * @param mimeType MIME type
     * @param fileName file name
     * @return parsed document
     * @throws ParseException if no parser found or parsing fails
     */
    public ParsedDocument parse(byte[] content, String mimeType, String fileName) throws ParseException {
        DocumentParser parser = findParser(mimeType, fileName);

        if (parser == null) {
            throw new ParseException("No parser available for file: " + fileName + " (MIME: " + mimeType + ")");
        }

        try {
            logger.info("Parsing {} with {}", fileName, parser.getParserName());
            ParsedDocument result = parser.parse(content, fileName);
            logger.info("Successfully parsed {} - extracted {} chars", fileName,
                result.getFullText() != null ? result.getFullText().length() : 0);
            return result;
        } catch (ParseException e) {
            logger.error("Failed to parse {} with {}: {}", fileName, parser.getParserName(), e.getMessage());
            throw e;
        } catch (Exception e) {
            logger.error("Unexpected error parsing {} with {}", fileName, parser.getParserName(), e);
            throw new ParseException("Unexpected error parsing " + fileName, e);
        }
    }

    /**
     * Get all registered parsers (for debugging/testing).
     *
     * @return list of registered parsers
     */
    public List<DocumentParser> getRegisteredParsers() {
        return new ArrayList<>(parsers);
    }

    /**
     * Get count of registered parsers.
     *
     * @return number of parsers
     */
    public int getParserCount() {
        return parsers.size();
    }
}
