package com.tiptech.dela.service;

import com.tiptech.dela.model.DelaUserContext;
import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * DelaVectorSearchService - Hybrid Search Service
 *
 * Combines vector similarity search with traditional full-text search
 * for optimal retrieval performance.
 *
 * Search strategies:
 * - Vector search (semantic similarity using embeddings)
 * - Full-text search (keyword matching using SQLite FTS5)
 * - Hybrid search (combines both with score fusion)
 *
 * Implements PBI 2491379: RAG Query Pipeline - Hybrid Search
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaVectorSearchService {

    private static final Logger logger = LogManager.getLogger(DelaVectorSearchService.class);

    private VectorStore vectorStore;
    private DelaSQLiteRepository sqliteRepository;

    private int topK = 5;
    private double similarityThreshold = 0.7;
    private boolean hybridSearchEnabled = true;

    /**
     * Perform hybrid search combining vector and full-text search
     *
     * @param query Natural language query
     * @param userContext User permissions context
     * @param topK Number of results to return
     * @return List of relevant documents with metadata
     */
    public List<Document> hybridSearch(String query, DelaUserContext userContext, int topK) {
        if (query == null || query.trim().isEmpty()) {
            logger.warn("Empty query provided to hybrid search");
            return new ArrayList<>();
        }

        try {
            List<Document> results = new ArrayList<>();

            if (hybridSearchEnabled) {
                // Perform both vector and full-text search
                List<Document> vectorResults = vectorSearch(query, userContext, topK);
                List<Document> textResults = fullTextSearch(query, userContext, topK);

                // Merge and re-rank results
                results = mergeResults(vectorResults, textResults, topK);

                logger.info("Hybrid search completed: {} vector + {} text = {} merged results",
                    vectorResults.size(), textResults.size(), results.size());
            } else {
                // Vector search only
                results = vectorSearch(query, userContext, topK);
                logger.info("Vector search completed: {} results", results.size());
            }

            return results;

        } catch (Exception e) {
            logger.error("Hybrid search failed for query: {}", query, e);
            return new ArrayList<>();
        }
    }

    /**
     * Perform vector similarity search
     */
    public List<Document> vectorSearch(String query, DelaUserContext userContext, int k) {
        if (vectorStore == null) {
            logger.warn("VectorStore not initialized, returning empty results");
            return new ArrayList<>();
        }

        try {
            // Create search request with metadata filters
            Map<String, Object> filterMetadata = new HashMap<>();
            filterMetadata.put("businessUnit", userContext.getBusinessUnit());

            SearchRequest searchRequest = SearchRequest.query(query)
                .withTopK(k)
                .withSimilarityThreshold(similarityThreshold)
                .withFilterExpression("businessUnit == '" + userContext.getBusinessUnit() + "'");

            List<Document> documents = vectorStore.similaritySearch(searchRequest);

            logger.debug("Vector search returned {} documents for query: {}", documents.size(), query);
            return documents;

        } catch (Exception e) {
            logger.error("Vector search failed", e);
            return new ArrayList<>();
        }
    }

    /**
     * Perform full-text search using SQLite FTS5
     */
    public List<Document> fullTextSearch(String query, DelaUserContext userContext, int limit) {
        if (sqliteRepository == null) {
            logger.warn("SQLite repository not initialized");
            return new ArrayList<>();
        }

        try {
            // Perform FTS search
            List<Map<String, Object>> results = sqliteRepository.fullTextSearch(
                query, userContext, limit);

            // Convert to Document objects
            List<Document> documents = new ArrayList<>();
            for (Map<String, Object> result : results) {
                Document doc = new Document(
                    query, // placeholder content
                    result
                );
                documents.add(doc);
            }

            logger.debug("Full-text search returned {} documents", documents.size());
            return documents;

        } catch (Exception e) {
            logger.error("Full-text search failed", e);
            return new ArrayList<>();
        }
    }

    /**
     * Merge and re-rank results from vector and full-text search
     * Uses reciprocal rank fusion (RRF) for score combination
     */
    private List<Document> mergeResults(List<Document> vectorResults,
                                       List<Document> textResults,
                                       int topK) {
        Map<String, Document> docMap = new HashMap<>();
        Map<String, Double> scoreMap = new HashMap<>();

        final int k = 60; // RRF constant

        // Add vector search results with RRF scores
        for (int i = 0; i < vectorResults.size(); i++) {
            Document doc = vectorResults.get(i);
            String dmsn = (String) doc.getMetadata().get("dmsn");

            double score = 1.0 / (k + i + 1);
            scoreMap.put(dmsn, score);
            docMap.put(dmsn, doc);
        }

        // Add full-text search results with RRF scores
        for (int i = 0; i < textResults.size(); i++) {
            Document doc = textResults.get(i);
            String dmsn = (String) doc.getMetadata().get("dmsn");

            double score = 1.0 / (k + i + 1);
            scoreMap.merge(dmsn, score, Double::sum);
            docMap.putIfAbsent(dmsn, doc);
        }

        // Sort by combined score and take top K
        List<Document> merged = new ArrayList<>(docMap.values());
        merged.sort((d1, d2) -> {
            String dmsn1 = (String) d1.getMetadata().get("dmsn");
            String dmsn2 = (String) d2.getMetadata().get("dmsn");
            return Double.compare(scoreMap.get(dmsn2), scoreMap.get(dmsn1));
        });

        return merged.subList(0, Math.min(topK, merged.size()));
    }

    // Setters for Spring XML configuration

    public void setVectorStore(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
        logger.info("VectorStore configured");
    }

    public void setSqliteRepository(DelaSQLiteRepository sqliteRepository) {
        this.sqliteRepository = sqliteRepository;
        logger.info("SQLite repository configured");
    }

    public void setTopK(int topK) {
        this.topK = topK;
    }

    public void setSimilarityThreshold(double threshold) {
        this.similarityThreshold = threshold;
    }

    public void setHybridSearchEnabled(boolean enabled) {
        this.hybridSearchEnabled = enabled;
        logger.info("Hybrid search {}", enabled ? "ENABLED" : "DISABLED");
    }
}
