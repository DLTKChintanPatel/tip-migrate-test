package com.tiptech.documentationengine.api;

import com.tiptech.documentationengine.core.DocumentParsingEngine;
import com.tiptech.documentationengine.dto.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.*;

/**
 * REST API Controller for Documentation Parsing & Integration Engine
 * Provides endpoints for parsing, searching, and managing documentation
 */
@RestController
@RequestMapping("/api/documentation")
@CrossOrigin(origins = "*")
public class DocumentationEngineController {
    
    private static final Logger logger = LogManager.getLogger(DocumentationEngineController.class);
    
    @Autowired
    private DocumentParsingEngine documentParsingEngine;
    
    /**
     * Parse documents from multiple sources
     * POST /api/documentation/parse
     */
    @PostMapping("/parse")
    public ResponseEntity<ParsedDocumentCollectionResponse> parseDocuments(
            @RequestBody DocumentSourceRequestDTO request) {
        
        logger.info("Received request to parse {} document sources", 
                   request.getSources().size());
        
        try {
            if (request.getSources() == null || request.getSources().isEmpty()) {
                ParsedDocumentCollectionResponse errorResponse = new ParsedDocumentCollectionResponse();
                errorResponse.setErrorMessage("No document sources provided");
                return ResponseEntity.badRequest().body(errorResponse);
            }
            
            ParsedDocumentCollectionResponse response = documentParsingEngine.parseDocuments(request);
            
            if (response.getSuccessCount() > 0) {
                logger.info("Successfully parsed {} out of {} documents", 
                           response.getSuccessCount(), request.getSources().size());
                return ResponseEntity.ok(response);
            } else {
                logger.warn("Failed to parse any documents from {} sources", 
                           request.getSources().size());
                return ResponseEntity.status(422).body(response); // Unprocessable Entity
            }
            
        } catch (Exception e) {
            logger.error("Error processing document parsing request", e);
            
            ParsedDocumentCollectionResponse errorResponse = new ParsedDocumentCollectionResponse();
            errorResponse.setErrorMessage("Internal server error: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    /**
     * Search parsed documents
     * GET /api/documentation/search
     */
    @GetMapping("/search")
    public ResponseEntity<DocumentSearchResponse> searchDocuments(
            @RequestParam(required = false) String query,
            @RequestParam(required = false) String sourceType,
            @RequestParam(required = false) String tag,
            @RequestParam(required = false) String dateFrom,
            @RequestParam(required = false) String dateTo,
            @RequestParam(defaultValue = "0") int offset,
            @RequestParam(defaultValue = "20") int limit,
            @RequestParam(defaultValue = "relevance") String sortBy,
            @RequestParam(defaultValue = "desc") String sortOrder) {
        
        logger.info("Received search request: query='{}', sourceType='{}', tag='{}'", 
                   query, sourceType, tag);
        
        try {
            DocumentSearchRequestDTO request = new DocumentSearchRequestDTO();
            request.setQuery(query);
            request.setOffset(offset);
            request.setLimit(limit);
            request.setSortBy(sortBy);
            request.setSortOrder(sortOrder);
            
            // Add filters
            if (sourceType != null && !sourceType.trim().isEmpty()) {
                request.addFilter("sourceType", sourceType);
            }
            if (tag != null && !tag.trim().isEmpty()) {
                request.addFilter("tag", tag);
            }
            if (dateFrom != null && !dateFrom.trim().isEmpty()) {
                request.addFilter("dateFrom", dateFrom);
            }
            if (dateTo != null && !dateTo.trim().isEmpty()) {
                request.addFilter("dateTo", dateTo);
            }
            
            DocumentSearchResponse response = documentParsingEngine.searchDocuments(request);
            
            logger.info("Search completed: {} results found", response.getTotalCount());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error processing search request", e);
            
            DocumentSearchResponse errorResponse = new DocumentSearchResponse();
            errorResponse.setErrorMessage("Search failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    /**
     * Get documentation statistics
     * GET /api/documentation/stats
     */
    @GetMapping("/stats")
    public ResponseEntity<DocumentStatsResponse> getDocumentStats() {
        logger.info("Received request for documentation statistics");
        
        try {
            DocumentStatsResponse response = documentParsingEngine.getDocumentStats();
            
            logger.info("Generated statistics for {} documents", response.getTotalDocuments());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error generating documentation statistics", e);
            
            DocumentStatsResponse errorResponse = new DocumentStatsResponse();
            errorResponse.setErrorMessage("Failed to generate statistics: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    /**
     * Synchronize all document sources
     * POST /api/documentation/sync
     */
    @PostMapping("/sync")
    public ResponseEntity<DocumentSyncResponse> synchronizeAllSources() {
        logger.info("Received request to synchronize all document sources");
        
        try {
            DocumentSyncResponse response = documentParsingEngine.synchronizeAllSources();
            
            logger.info("Synchronization completed: {}", response.getMessage());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error during source synchronization", e);
            
            DocumentSyncResponse errorResponse = new DocumentSyncResponse();
            errorResponse.setErrorMessage("Synchronization failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
    
    /**
     * Get supported document source types
     * GET /api/documentation/source-types
     */
    @GetMapping("/source-types")
    public ResponseEntity<List<String>> getSupportedSourceTypes() {
        logger.debug("Received request for supported source types");
        
        List<String> sourceTypes = Arrays.stream(DocumentSourceDTO.DocumentSourceType.values())
            .map(Enum::name)
            .toList();
        
        return ResponseEntity.ok(sourceTypes);
    }
    
    /**
     * Health check endpoint
     * GET /api/documentation/health
     */
    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> healthCheck() {
        Map<String, Object> health = new HashMap<>();
        health.put("status", "UP");
        health.put("service", "Documentation Parsing & Integration Engine");
        health.put("timestamp", new Date());
        health.put("version", "1.0.0");
        
        try {
            DocumentStatsResponse stats = documentParsingEngine.getDocumentStats();
            health.put("documents_indexed", stats.getTotalDocuments());
            health.put("average_quality_score", stats.getAverageQualityScore());
        } catch (Exception e) {
            health.put("stats_error", e.getMessage());
        }
        
        return ResponseEntity.ok(health);
    }
    
    /**
     * Advanced search with POST body for complex queries
     * POST /api/documentation/search/advanced
     */
    @PostMapping("/search/advanced")
    public ResponseEntity<DocumentSearchResponse> advancedSearch(
            @RequestBody DocumentSearchRequestDTO request) {
        
        logger.info("Received advanced search request: query='{}', filters={}", 
                   request.getQuery(), request.getFilters());
        
        try {
            DocumentSearchResponse response = documentParsingEngine.searchDocuments(request);
            
            logger.info("Advanced search completed: {} results found", response.getTotalCount());
            return ResponseEntity.ok(response);
            
        } catch (Exception e) {
            logger.error("Error processing advanced search request", e);
            
            DocumentSearchResponse errorResponse = new DocumentSearchResponse();
            errorResponse.setErrorMessage("Advanced search failed: " + e.getMessage());
            return ResponseEntity.internalServerError().body(errorResponse);
        }
    }
}