package com.tiptech.documentationengine.core;

import com.tiptech.documentationengine.parsers.*;
import com.tiptech.documentationengine.dto.*;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.*;
import java.util.concurrent.*;
import java.util.stream.Collectors;

/**
 * Core Documentation Parsing Engine
 * Orchestrates parsing of multiple documentation formats and provides unified access
 */
@Service
public class DocumentParsingEngine {
    
    private static final Logger logger = LogManager.getLogger(DocumentParsingEngine.class);
    
    @Autowired
    private ConfluenceParser confluenceParser;
    
    @Autowired
    private NotionParser notionParser;
    
    @Autowired
    private MarkdownParser markdownParser;
    
    @Autowired
    private ApiSpecParser apiSpecParser;
    
    @Autowired
    private DocumentIndexingService indexingService;
    
    @Autowired
    private DocumentQualityService qualityService;
    
    @Autowired
    private DocumentVersionService versionService;
    
    private final ExecutorService executorService = Executors.newCachedThreadPool();
    
    /**
     * Parse documents from multiple sources concurrently
     * @param sources List of document sources to parse
     * @return ParsedDocumentCollectionResponse containing all parsed documents
     */
    public ParsedDocumentCollectionResponse parseDocuments(DocumentSourceRequestDTO sources) {
        logger.info("Starting document parsing for {} sources", sources.getSources().size());
        
        List<CompletableFuture<ParsedDocumentResponse>> futures = sources.getSources()
            .parallelStream()
            .map(source -> CompletableFuture.supplyAsync(() -> parseDocument(source), executorService))
            .collect(Collectors.toList());
        
        ParsedDocumentCollectionResponse response = new ParsedDocumentCollectionResponse();
        List<ParsedDocumentResponse> results = new ArrayList<>();
        
        try {
            CompletableFuture<Void> allOf = CompletableFuture.allOf(
                futures.toArray(new CompletableFuture[0])
            );
            
            allOf.get(30, TimeUnit.SECONDS);
            
            for (CompletableFuture<ParsedDocumentResponse> future : futures) {
                if (future.isDone() && !future.isCompletedExceptionally()) {
                    results.add(future.get());
                }
            }
            
            response.setDocuments(results);
            response.setTotalCount(results.size());
            response.setSuccessCount((int) results.stream().filter(r -> r.isSuccess()).count());
            response.setErrorCount(results.size() - response.getSuccessCount());
            
            // Index successfully parsed documents
            List<ParsedDocumentResponse> successfulDocs = results.stream()
                .filter(ParsedDocumentResponse::isSuccess)
                .collect(Collectors.toList());
                
            if (!successfulDocs.isEmpty()) {
                indexingService.indexDocuments(successfulDocs);
                logger.info("Indexed {} documents successfully", successfulDocs.size());
            }
            
        } catch (Exception e) {
            logger.error("Error during document parsing", e);
            response.setErrorMessage("Failed to parse documents: " + e.getMessage());
        }
        
        logger.info("Document parsing completed. Success: {}, Errors: {}", 
                   response.getSuccessCount(), response.getErrorCount());
        
        return response;
    }
    
    /**
     * Parse a single document based on its source type
     */
    private ParsedDocumentResponse parseDocument(DocumentSourceDTO source) {
        try {
            logger.debug("Parsing document from source: {} ({})", source.getUrl(), source.getType());
            
            ParsedDocumentResponse response = switch (source.getType()) {
                case CONFLUENCE -> confluenceParser.parse(source);
                case NOTION -> notionParser.parse(source);
                case MARKDOWN -> markdownParser.parse(source);
                case API_SPEC -> apiSpecParser.parse(source);
                default -> {
                    logger.warn("Unsupported document type: {}", source.getType());
                    yield createErrorResponse(source, "Unsupported document type: " + source.getType());
                }
            };
            
            if (response.isSuccess()) {
                // Enhance with quality metrics
                DocumentQualityMetrics quality = qualityService.analyzeDocument(response);
                response.setQualityMetrics(quality);
                
                // Track version information
                versionService.trackDocumentVersion(response);
            }
            
            return response;
            
        } catch (Exception e) {
            logger.error("Error parsing document from {}: {}", source.getUrl(), e.getMessage(), e);
            return createErrorResponse(source, e.getMessage());
        }
    }
    
    /**
     * Search parsed documents using unified search interface
     */
    public DocumentSearchResponse searchDocuments(DocumentSearchRequestDTO request) {
        logger.info("Searching documents with query: '{}', filters: {}", 
                   request.getQuery(), request.getFilters());
        
        try {
            DocumentSearchResponse response = indexingService.searchDocuments(request);
            
            // Enhance results with quality scores
            response.getResults().forEach(result -> {
                DocumentQualityMetrics quality = qualityService.getQualityMetrics(result.getDocumentId());
                result.setQualityScore(quality != null ? quality.getOverallScore() : 0.0);
            });
            
            logger.info("Search completed. Found {} results", response.getTotalCount());
            return response;
            
        } catch (Exception e) {
            logger.error("Error during document search", e);
            DocumentSearchResponse errorResponse = new DocumentSearchResponse();
            errorResponse.setErrorMessage("Search failed: " + e.getMessage());
            return errorResponse;
        }
    }
    
    /**
     * Get document parsing and quality statistics
     */
    public DocumentStatsResponse getDocumentStats() {
        logger.debug("Generating document statistics");
        
        DocumentStatsResponse stats = new DocumentStatsResponse();
        
        try {
            // Get basic counts
            stats.setTotalDocuments(indexingService.getTotalDocumentCount());
            stats.setDocumentsByType(indexingService.getDocumentCountsByType());
            
            // Get quality statistics
            DocumentQualityStats qualityStats = qualityService.getQualityStatistics();
            stats.setAverageQualityScore(qualityStats.getAverageScore());
            stats.setQualityDistribution(qualityStats.getScoreDistribution());
            
            // Get recent activity
            stats.setRecentlyUpdated(versionService.getRecentlyUpdatedDocuments(10));
            
            logger.debug("Generated statistics for {} documents", stats.getTotalDocuments());
            
        } catch (Exception e) {
            logger.error("Error generating document statistics", e);
            stats.setErrorMessage("Failed to generate statistics: " + e.getMessage());
        }
        
        return stats;
    }
    
    /**
     * Trigger synchronization of all document sources
     */
    public DocumentSyncResponse synchronizeAllSources() {
        logger.info("Starting synchronization of all document sources");
        
        DocumentSyncResponse response = new DocumentSyncResponse();
        
        try {
            // Get all configured sources
            List<DocumentSourceDTO> sources = getConfiguredSources();
            
            // Check for changes in each source
            List<DocumentSourceDTO> changedSources = new ArrayList<>();
            for (DocumentSourceDTO source : sources) {
                if (versionService.hasChanges(source)) {
                    changedSources.add(source);
                }
            }
            
            if (changedSources.isEmpty()) {
                response.setMessage("No changes detected in any sources");
                response.setUpdatedCount(0);
            } else {
                // Parse changed sources
                DocumentSourceRequestDTO request = new DocumentSourceRequestDTO();
                request.setSources(changedSources);
                
                ParsedDocumentCollectionResponse parseResult = parseDocuments(request);
                
                response.setUpdatedCount(parseResult.getSuccessCount());
                response.setErrorCount(parseResult.getErrorCount());
                response.setMessage(String.format("Synchronized %d sources, %d errors", 
                                                parseResult.getSuccessCount(), 
                                                parseResult.getErrorCount()));
            }
            
            logger.info("Synchronization completed: {}", response.getMessage());
            
        } catch (Exception e) {
            logger.error("Error during source synchronization", e);
            response.setErrorMessage("Synchronization failed: " + e.getMessage());
        }
        
        return response;
    }
    
    /**
     * Create error response for failed parsing
     */
    private ParsedDocumentResponse createErrorResponse(DocumentSourceDTO source, String errorMessage) {
        ParsedDocumentResponse response = new ParsedDocumentResponse();
        response.setSuccess(false);
        response.setErrorMessage(errorMessage);
        response.setSourceUrl(source.getUrl());
        response.setSourceType(source.getType().toString());
        return response;
    }
    
    /**
     * Get all configured document sources
     */
    private List<DocumentSourceDTO> getConfiguredSources() {
        // This would typically come from database configuration
        // For now, return empty list - to be implemented
        return new ArrayList<>();
    }
}