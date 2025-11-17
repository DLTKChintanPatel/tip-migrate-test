package com.tiptech.dela.service;

import com.tiptech.dela.dto.SearchResult;
import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * DelaVectorSearchService
 *
 * Provides vector similarity search capabilities for RAG (Retrieval-Augmented Generation).
 * Uses DGPT embeddings and Vectorlite HNSW index for fast approximate nearest neighbor search.
 *
 * Key Features:
 * - Query embedding generation via DGPT
 * - HNSW vector similarity search
 * - Business unit filtering for security
 * - Similarity threshold filtering
 * - Top-K retrieval
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaVectorSearchService {

    private static final Logger logger = LogManager.getLogger(DelaVectorSearchService.class);

    private DGPTService dgptService;
    private DelaSQLiteRepository sqliteRepository;

    // Configuration
    private int topK = 5;
    private double similarityThreshold = 0.7;

    // Setters for Spring injection

    public void setDgptService(DGPTService dgptService) {
        this.dgptService = dgptService;
    }

    public void setSqliteRepository(DelaSQLiteRepository sqliteRepository) {
        this.sqliteRepository = sqliteRepository;
    }

    public void setTopK(int topK) {
        this.topK = topK;
    }

    public void setSimilarityThreshold(double similarityThreshold) {
        this.similarityThreshold = similarityThreshold;
    }

    /**
     * Search for relevant document chunks using vector similarity
     *
     * @param userEmail User email for DGPT authentication
     * @param query User's search query
     * @param topK Number of results to return (default: 5)
     * @param businessUnit Filter by business unit (null for no filter)
     * @return List of search results ordered by similarity score
     */
    public List<SearchResult> searchDocuments(String userEmail, String query, int topK, String businessUnit) {
        try {
            logger.info("Vector search: query='{}', topK={}, businessUnit={}", query, topK, businessUnit);

            // Step 1: Generate query embedding via DGPT
            long startTime = System.currentTimeMillis();
            List<Double> queryEmbedding = dgptService.getEmbeddings(userEmail, query, "rag-search");
            long embeddingTime = System.currentTimeMillis() - startTime;

            if (queryEmbedding == null || queryEmbedding.size() != 3072) {
                logger.error("Failed to generate query embedding or invalid dimensions");
                return new ArrayList<>();
            }

            logger.debug("Query embedding generated in {}ms", embeddingTime);

            // Step 2: Perform vector search using HNSW
            startTime = System.currentTimeMillis();
            List<Map<String, Object>> rawResults = sqliteRepository.vectorSearch(
                queryEmbedding,
                topK,
                similarityThreshold,
                businessUnit
            );
            long searchTime = System.currentTimeMillis() - startTime;

            logger.info("Vector search completed in {}ms, found {} results", searchTime, rawResults.size());

            // Step 3: Convert to SearchResult DTOs
            List<SearchResult> searchResults = new ArrayList<>();
            for (Map<String, Object> raw : rawResults) {
                SearchResult result = new SearchResult();
                result.setChunkId((String) raw.get("chunkId"));
                result.setDmsn((String) raw.get("dmsn"));
                result.setDocumentTitle((String) raw.get("documentTitle"));
                result.setFileName((String) raw.get("fileName"));
                result.setChunkText((String) raw.get("chunkText"));
                result.setChunkIndex((Integer) raw.get("chunkIndex"));
                result.setSimilarityScore((Double) raw.get("similarityScore"));
                result.setDocumentPath((String) raw.get("documentPath"));
                result.setBusinessUnit((String) raw.get("businessUnit"));
                result.setUploadedBy((String) raw.get("uploadedBy"));
                result.setFileType((String) raw.get("fileType"));
                searchResults.add(result);
            }

            // Log top results for debugging
            if (!searchResults.isEmpty()) {
                logger.debug("Top search results:");
                for (int i = 0; i < Math.min(3, searchResults.size()); i++) {
                    SearchResult r = searchResults.get(i);
                    logger.debug("  {}. {} (score: {}, chunk: {})",
                        i + 1, r.getDocumentTitle(), r.getSimilarityScore(), r.getChunkIndex());
                }
            }

            return searchResults;

        } catch (Exception e) {
            logger.error("Vector search failed for query: {}", query, e);
            return new ArrayList<>();
        }
    }

    /**
     * Search with default topK and businessUnit
     */
    public List<SearchResult> searchDocuments(String userEmail, String query, String businessUnit) {
        return searchDocuments(userEmail, query, this.topK, businessUnit);
    }

    /**
     * Build context string from search results for RAG
     *
     * @param results Search results
     * @param maxContextLength Maximum context length in characters
     * @return Formatted context string
     */
    public String buildContextFromResults(List<SearchResult> results, int maxContextLength) {
        if (results == null || results.isEmpty()) {
            return "";
        }

        StringBuilder context = new StringBuilder();
        int currentLength = 0;

        for (int i = 0; i < results.size(); i++) {
            SearchResult result = results.get(i);

            // Format: [Document Title - Chunk N] Content
            String formattedChunk = String.format(
                "[%s - Chunk %d]\n%s\n\n",
                result.getDocumentTitle(),
                result.getChunkIndex() + 1,
                result.getChunkText()
            );

            // Check if adding this chunk would exceed max length
            if (currentLength + formattedChunk.length() > maxContextLength && i > 0) {
                logger.debug("Context truncated at {} characters (max: {})", currentLength, maxContextLength);
                break;
            }

            context.append(formattedChunk);
            currentLength += formattedChunk.length();
        }

        return context.toString();
    }

    /**
     * Build context with default max length (8000 characters)
     */
    public String buildContextFromResults(List<SearchResult> results) {
        return buildContextFromResults(results, 8000);
    }

    /**
     * Get search statistics for monitoring
     *
     * @param businessUnit Filter by business unit (null for all)
     * @return Statistics map
     */
    public Map<String, Object> getSearchStatistics(String businessUnit) {
        return sqliteRepository.getRAGStatistics(businessUnit);
    }

    /**
     * Check if vector search is available
     *
     * @return true if vector search can be performed
     */
    public boolean isVectorSearchAvailable() {
        try {
            return sqliteRepository.isVectorExtensionLoaded();
        } catch (Exception e) {
            logger.warn("Vector search not available: {}", e.getMessage());
            return false;
        }
    }
}
