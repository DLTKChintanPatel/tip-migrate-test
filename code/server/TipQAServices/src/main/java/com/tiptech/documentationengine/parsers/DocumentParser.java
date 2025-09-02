package com.tiptech.documentationengine.parsers;

import com.tiptech.documentationengine.dto.DocumentSourceDTO;
import com.tiptech.documentationengine.dto.ParsedDocumentResponse;

/**
 * Interface for document parsers
 * Defines the contract for parsing different types of documentation sources
 */
public interface DocumentParser {
    
    /**
     * Parse a document from the given source
     * 
     * @param source The document source configuration
     * @return ParsedDocumentResponse containing the parsed content and metadata
     */
    ParsedDocumentResponse parse(DocumentSourceDTO source);
    
    /**
     * Check if the parser supports the given source type
     * 
     * @param sourceType The document source type
     * @return true if supported, false otherwise
     */
    default boolean supports(DocumentSourceDTO.DocumentSourceType sourceType) {
        return getSupportedTypes().contains(sourceType);
    }
    
    /**
     * Get the list of supported document source types
     * 
     * @return Set of supported source types
     */
    default java.util.Set<DocumentSourceDTO.DocumentSourceType> getSupportedTypes() {
        return java.util.Set.of();
    }
    
    /**
     * Validate that the source configuration is correct for this parser
     * 
     * @param source The document source to validate
     * @return true if valid, false otherwise
     */
    default boolean validateSource(DocumentSourceDTO source) {
        return source != null && 
               source.getUrl() != null && 
               !source.getUrl().trim().isEmpty() &&
               supports(source.getType());
    }
    
    /**
     * Get parser name/identifier
     * 
     * @return Parser name
     */
    default String getParserName() {
        return this.getClass().getSimpleName();
    }
}