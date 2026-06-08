package com.tiptech.dela.service;

import com.tiptech.dela.dto.SearchResult;
import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

/**
 * DelaVectorSearchService
 *
 * Provides vector similarity search capabilities for RAG (Retrieval-Augmented Generation).
 * MIGRATION v2.0.0: Uses AIProviderFactory for multi-provider embedding support
 *
 * Key Features:
 * - Query embedding generation via configured provider (OpenAI/Azure/Bedrock/Anthropic)
 * - HNSW vector similarity search
 * - Business unit filtering for security
 * - Similarity threshold filtering
 * - Top-K retrieval
 *
 * @author Ramesh
 * @version 2.0.0
 */
public class DelaVectorSearchService {

    private static final Logger logger = LogManager.getLogger(DelaVectorSearchService.class);

    private com.tiptech.dela.provider.AIProviderFactory aiProviderFactory;
    private DelaSQLiteRepository sqliteRepository;

    // Search configuration
    private int topK = 10;
    private double similarityThreshold = 0.35;

    // PN-shaped token detector for hybrid lookup.
    // Matches identifiers like "ABC-123", "LJRPNDELA.008", "PN_001", "7400.1" — i.e.
    // tokens of length >= 4 containing at least one digit and only alphanumerics +
    // common separators (. _ -). Pure words ("documents", "report", "part") and
    // short tokens are rejected by the digit requirement + length floor.
    private static final Pattern PN_TOKEN_PATTERN =
            Pattern.compile("\\b(?=[A-Za-z0-9._\\-]{4,})(?=[^\\s]*\\d)[A-Za-z0-9][A-Za-z0-9._\\-]{3,}\\b");

    // Setters for Spring injection

    public void setAiProviderFactory(com.tiptech.dela.provider.AIProviderFactory aiProviderFactory) {
        this.aiProviderFactory = aiProviderFactory;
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
     * @param userEmail User email for authentication
     * @param query User's search query
     * @param topK Number of results to return (default: 5)
     * @param businessUnit Filter by business unit (null for no filter)
     * @return List of search results ordered by similarity score
     */
    public List<SearchResult> searchDocuments(String userEmail, String query, int topK, String businessUnit) {
        try {
            logger.debug("Vector search: query='{}', topK={}, businessUnit={}", query, topK, businessUnit);

            long startTime = System.currentTimeMillis();
            com.tiptech.dela.model.ai.AIEmbeddingRequest embeddingRequest =
                new com.tiptech.dela.model.ai.AIEmbeddingRequest(userEmail, query, "rag-search");

            com.tiptech.dela.provider.AIProviderService embeddingProvider =
                aiProviderFactory.getEmbeddingProvider();
            com.tiptech.dela.model.ai.AIEmbeddingResponse embeddingResponse =
                embeddingProvider.getEmbeddings(embeddingRequest);

            List<Double> queryEmbedding = embeddingResponse.getEmbedding();
            long embeddingTime = System.currentTimeMillis() - startTime;

            if (queryEmbedding == null) {
                logger.error("Failed to generate query embedding - embedding is null");
                return new ArrayList<>();
            }

            // Validate the embedding dimension is supported
            try {
                sqliteRepository.validateEmbeddingDimension(queryEmbedding);
                logger.debug("Query embedding validated: {}d dimensions", queryEmbedding.size());
            } catch (IllegalArgumentException e) {
                logger.error("Invalid query embedding dimension: {}", e.getMessage());
                return new ArrayList<>();
            }

            logger.debug("Query embedding generated in {}ms ({}d)", embeddingTime, queryEmbedding.size());

            // Step 2: Perform vector search using Python (bypasses Windows JDBC/JNI crash)
            // PERFORMANCE FIX: When filtering by business unit, search for more results
            // to ensure we have enough after BU filtering
            int searchTopK = topK;
            if (businessUnit != null && !businessUnit.trim().isEmpty()) {
                // Multiply by 10 to compensate for BU filtering
                // Example: If requesting 10 results from ORA, search globally for 100
                // to ensure at least 10 ORA results remain after filtering
                searchTopK = topK * 10;
                logger.debug("Business unit filter active ({}), increased search topK from {} to {}",
                    businessUnit, topK, searchTopK);
            }

            startTime = System.currentTimeMillis();
            List<Map<String, Object>> rawResults = sqliteRepository.vectorSearchViaPython(
                queryEmbedding,
                searchTopK,  // Use increased topK
                similarityThreshold,
                businessUnit
            );
            long searchTime = System.currentTimeMillis() - startTime;

            logger.debug("Vector search completed in {}ms, found {} results (threshold={})",
                searchTime, rawResults.size(), similarityThreshold);

            if (!rawResults.isEmpty()) {
                logger.debug("Top {} results (showing similarity scores):", Math.min(3, rawResults.size()));
                for (int i = 0; i < Math.min(3, rawResults.size()); i++) {
                    Map<String, Object> raw = rawResults.get(i);
                    String chunkText = (String) raw.get("chunkText");
                    String preview = chunkText != null && chunkText.length() > 100
                        ? chunkText.substring(0, 100) + "..."
                        : chunkText;
                    logger.debug("  [{}] Score: {:.4f} | Doc: {} | Chunk: {}",
                        i + 1,
                        raw.get("similarityScore"),
                        raw.get("documentTitle"),
                        preview);
                }
            } else {
                logger.warn("No results found for query '{}' with threshold {} - consider lowering threshold or checking data",
                    query, similarityThreshold);
            }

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
                result.setDmStatus((String) raw.get("dmStatus"));
                result.setDeptNumber((String) raw.get("deptNumber"));
                result.setProjectCode((String) raw.get("projectCode"));
                result.setPartNumbers((String) raw.get("partNumbers")); // JMW-0002
                result.setDmTypeCode((String) raw.get("dmTypeCode"));   // JMW-0005/0003
                result.setSuperseded((String) raw.get("superseded"));   // JMW-0005
                result.setProgramCode((String) raw.get("programCode")); // JMW-0004
                searchResults.add(result);
            }

            // JMW-0002 hybrid PN lookup: vector search ranks short identifier-only
            // enrichment chunks like "[Associated Part Numbers: ABC-123]" poorly, so
            // PN literals in the query often miss top-K. Prepend a direct metadata
            // match on dela_documents.part_numbers so JMW-0002.05 INCLUDE works for
            // part-number-based prompts the same way it works for content prompts.
            List<String> pnTokens = extractPnLikeTokens(query);
            if (!pnTokens.isEmpty() && businessUnit != null && !businessUnit.trim().isEmpty()) {
                List<SearchResult> pnHits = sqliteRepository.findDocumentsByPartNumber(
                        pnTokens, businessUnit, topK);
                if (!pnHits.isEmpty()) {
                    logger.debug("PN hybrid lookup added {} direct hit(s) for tokens {}", pnHits.size(), pnTokens);
                    // PN-direct hits go first — they're an authoritative metadata match
                    // and carry similarity score 1.0, so DMSN dedup below keeps them
                    // over any vector hit for the same doc.
                    List<SearchResult> merged = new ArrayList<>(pnHits.size() + searchResults.size());
                    merged.addAll(pnHits);
                    merged.addAll(searchResults);
                    searchResults = merged;
                }
            }

            // JMW-0002 DEF-1: Deduplicate by DMSN keeping highest-score SearchResult per document.
            // Both the enrichment chunk ("[Associated Part Numbers: ...]") and real content chunks
            // can match the same query, causing the same document to appear twice in results.
            int beforeDedup = searchResults.size();
            java.util.Map<String, SearchResult> dmsnMap = new java.util.LinkedHashMap<>();
            for (SearchResult r : searchResults) {
                String dmsn = r.getDmsn();
                if (!dmsnMap.containsKey(dmsn) ||
                        r.getSimilarityScore() > dmsnMap.get(dmsn).getSimilarityScore()) {
                    dmsnMap.put(dmsn, r);
                }
            }
            searchResults = new ArrayList<>(dmsnMap.values());
            logger.debug("After DMSN deduplication: {} unique documents (was {} chunks)",
                searchResults.size(), beforeDedup);

            if (searchResults.size() > topK) {
                logger.debug("Limiting results from {} to requested topK={}", searchResults.size(), topK);
                searchResults = searchResults.subList(0, topK);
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
     * Preprocess query: normalize whitespace and punctuation
     */
    private String preprocessQuery(String query) {
        if (query == null || query.trim().isEmpty()) {
            return query;
        }

        String processed = query;

        // 1. Normalize whitespace
        processed = processed.trim().replaceAll("\\s+", " ");

        // 2. Remove redundant punctuation
        processed = processed.replaceAll("[!]{2,}", "!");
        processed = processed.replaceAll("[?]{2,}", "?");
        processed = processed.replaceAll("\\.{2,}", ".");

        if (!processed.equals(query)) {
            logger.debug("Query preprocessing: '{}' → '{}'", query, processed);
        }

        return processed;
    }

    /**
     * Rewrite questions to statement form for better semantic matching
     *
     * Examples:
     *  "Is Deltek product-based?" → "Deltek product-based"
     *  "Does X do Y?" → "X do Y"
     *  "What is X?" → "X"
     */
    private String rewriteQuestionToStatement(String query) {
        if (query == null || query.trim().isEmpty()) {
            return query;
        }

        String rewritten = query.trim();

        // Pattern 1: "Is/Are/Was/Were X Y?" → "X Y"
        if (rewritten.matches("(?i)^(is|are|was|were)\\s+.+\\?$")) {
            rewritten = rewritten.replaceFirst("(?i)^(is|are|was|were)\\s+", "");
            rewritten = rewritten.replaceFirst("\\?$", "");
        }

        // Pattern 2: "Does/Do/Did X do Y?" → "X do Y"
        else if (rewritten.matches("(?i)^(does|do|did)\\s+.+\\?$")) {
            rewritten = rewritten.replaceFirst("(?i)^(does|do|did)\\s+", "");
            rewritten = rewritten.replaceFirst("\\?$", "");
        }

        // Pattern 3: "What is/are X?" → "X"
        else if (rewritten.matches("(?i)^what\\s+(is|are|was|were)\\s+.+\\?$")) {
            rewritten = rewritten.replaceFirst("(?i)^what\\s+(is|are|was|were)\\s+", "");
            rewritten = rewritten.replaceFirst("\\?$", "");
        }

        // Pattern 4: "How does/do X work?" → "X work"
        else if (rewritten.matches("(?i)^how\\s+(does|do|did)\\s+.+\\?$")) {
            rewritten = rewritten.replaceFirst("(?i)^how\\s+(does|do|did)\\s+", "");
            rewritten = rewritten.replaceFirst("\\?$", "");
        }

        // Pattern 5: "Why is/are X Y?" → "X Y"
        else if (rewritten.matches("(?i)^why\\s+(is|are|was|were)\\s+.+\\?$")) {
            rewritten = rewritten.replaceFirst("(?i)^why\\s+(is|are|was|were)\\s+", "");
            rewritten = rewritten.replaceFirst("\\?$", "");
        }

        rewritten = rewritten.trim();

        if (!rewritten.equals(query.trim())) {
            logger.debug("Query rewriting: '{}' → '{}'", query, rewritten);
        }

        return rewritten;
    }

    /**
     * Enhanced search with query preprocessing and multi-query strategy
     *
     * This method:
     * 1. Preprocesses the query (normalize whitespace, punctuation)
     * 2. Rewrites questions to statement form
     * 3. Searches with BOTH original and rewritten queries
     * 4. Merges results, keeping highest similarity scores
     * 5. Returns deduplicated, sorted results
     *
     * @param userEmail User email for authentication
     * @param query User's search query
     * @param topK Number of results to return
     * @param businessUnit Filter by business unit
     * @return Enhanced search results with better recall
     */
    public List<SearchResult> searchDocumentsEnhanced(
        String userEmail,
        String query,
        int topK,
        String businessUnit
    ) {
        try {
            long startTime = System.currentTimeMillis();
            logger.debug("Enhanced vector search: query='{}', topK={}", query, topK);

            // Step 1: Preprocess query
            String preprocessed = preprocessQuery(query);

            // Step 2: Generate rewritten version (question → statement)
            String rewritten = rewriteQuestionToStatement(preprocessed);

            // Step 3: Search with original/preprocessed query
            List<SearchResult> results1 = searchDocuments(userEmail, preprocessed, topK, businessUnit);
            logger.debug("Search with preprocessed query: {} results", results1.size());

            // Step 4: Search with rewritten query (if different)
            List<SearchResult> results2 = new ArrayList<>();
            if (!rewritten.equals(preprocessed)) {
                results2 = searchDocuments(userEmail, rewritten, topK, businessUnit);
                logger.debug("Search with rewritten query: {} results", results2.size());
            }

            // Step 5: Merge and deduplicate results
            java.util.Map<String, SearchResult> merged = new java.util.LinkedHashMap<>();

            // Add results from first search
            for (SearchResult r : results1) {
                merged.put(r.getChunkId(), r);
            }

            // Add results from second search, keeping higher scores
            for (SearchResult r : results2) {
                String chunkId = r.getChunkId();
                if (merged.containsKey(chunkId)) {
                    SearchResult existing = merged.get(chunkId);
                    // Keep the result with higher similarity score
                    if (r.getSimilarityScore() > existing.getSimilarityScore()) {
                        merged.put(chunkId, r);
                    }
                } else {
                    merged.put(chunkId, r);
                }
            }

            // Step 6: Sort by similarity score (descending)
            List<SearchResult> finalResults = new ArrayList<>(merged.values());
            finalResults.sort((a, b) -> Double.compare(
                b.getSimilarityScore(),
                a.getSimilarityScore()
            ));

            // Step 7: Limit to topK
            if (finalResults.size() > topK) {
                finalResults = finalResults.subList(0, topK);
            }

            // Step 8: Keyword fallback — if vector search returned nothing, search chunk_text directly.
            // Handles queries like "tell me about alcazar" where the term appears only as a passing
            // mention in a list and its chunk embedding is dominated by unrelated semantics.
            if (finalResults.isEmpty()) {
                List<String> keywords = extractKeywords(preprocessed);
                if (!keywords.isEmpty()) {
                    logger.info("Vector search returned 0 results for '{}' — attempting keyword fallback with: {}",
                        query, keywords);
                    List<Map<String, Object>> kwRaw = sqliteRepository.keywordSearchChunks(keywords, topK, businessUnit);
                    List<SearchResult> kwResults = new ArrayList<>();
                    for (Map<String, Object> raw : kwRaw) {
                        kwResults.add(mapRawToSearchResult(raw));
                    }
                    // Deduplicate by DMSN — keep first (highest keyword relevance order)
                    java.util.Map<String, SearchResult> kwMap = new java.util.LinkedHashMap<>();
                    for (SearchResult r : kwResults) {
                        if (!kwMap.containsKey(r.getDmsn())) kwMap.put(r.getDmsn(), r);
                    }
                    finalResults = new ArrayList<>(kwMap.values());
                    if (finalResults.size() > topK) finalResults = finalResults.subList(0, topK);
                    logger.info("Keyword fallback found {} document(s) for keywords: {}", finalResults.size(), keywords);
                }
            }

            long totalTime = System.currentTimeMillis() - startTime;
            logger.debug("Enhanced search completed in {}ms: {} unique results (from {} + {})",
                totalTime, finalResults.size(), results1.size(), results2.size());

            if (!finalResults.isEmpty()) {
                logger.debug("Top enhanced search results:");
                for (int i = 0; i < Math.min(3, finalResults.size()); i++) {
                    SearchResult r = finalResults.get(i);
                    logger.debug("  {}. {} (score: {:.3f})",
                        i + 1, r.getDocumentTitle(), r.getSimilarityScore());
                }
            }

            return finalResults;

        } catch (Exception e) {
            logger.error("Enhanced vector search failed for query: {}", query, e);
            return new ArrayList<>();
        }
    }

    /**
     * Enhanced search with default topK
     */
    public List<SearchResult> searchDocumentsEnhanced(
        String userEmail,
        String query,
        String businessUnit
    ) {
        return searchDocumentsEnhanced(userEmail, query, this.topK, businessUnit);
    }

    /**
     * Extract significant keywords from a query for keyword fallback search.
     * Strips common stop words and returns words >= 3 characters.
     */
    private List<String> extractKeywords(String query) {
        if (query == null || query.trim().isEmpty()) return new ArrayList<>();

        Set<String> stopWords = new HashSet<>(Arrays.asList(
            "tell", "me", "about", "more", "what", "is", "are", "was", "were",
            "the", "a", "an", "and", "or", "for", "of", "to", "in", "on", "at",
            "by", "with", "from", "how", "does", "do", "did", "can", "could",
            "please", "give", "show", "find", "list", "any", "some", "all",
            "this", "that", "which", "who", "when", "where", "have", "has", "had",
            "you", "your", "i", "we", "our", "they", "their", "he", "she", "its",
            "get", "not", "but", "its", "just", "very", "need", "want"
        ));

        List<String> keywords = new ArrayList<>();
        for (String word : query.toLowerCase().replaceAll("[^a-z0-9\\s]", " ").split("\\s+")) {
            if (word.length() >= 3 && !stopWords.contains(word)) {
                keywords.add(word);
            }
        }
        return keywords;
    }

    /**
     * Map a raw result map (from vectorSearchViaPython or keywordSearchChunks) to a SearchResult DTO.
     */
    private SearchResult mapRawToSearchResult(Map<String, Object> raw) {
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
        result.setFileType((String) raw.get("fileType"));
        result.setDmStatus((String) raw.get("dmStatus"));
        result.setDeptNumber((String) raw.get("deptNumber"));
        result.setProjectCode((String) raw.get("projectCode"));
        result.setPartNumbers((String) raw.get("partNumbers"));
        result.setDmTypeCode((String) raw.get("dmTypeCode"));
        result.setSuperseded((String) raw.get("superseded"));
        result.setProgramCode((String) raw.get("programCode"));
        return result;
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

            // JMW-0002 DEF-3: Skip enrichment chunks — they contain synthetic metadata text like
            // "[Associated Part Numbers: ABC-123]" which was added at index time for vector
            // searchability only. Sending it to the LLM as document content confuses the model.
            // The document is still cited in Sources[] via its title/DMSN.
            String chunkText = result.getChunkText();
            if (chunkText != null && chunkText.startsWith("[Associated Part Numbers:")) {
                logger.debug("Skipping enrichment chunk for DMSN:{} (part number metadata — not LLM context)",
                    result.getDmsn());
                continue;
            }

            // Format: [Document Title - Chunk N] Content
            String formattedChunk = String.format(
                "[%s - Chunk %d]\n%s\n\n",
                result.getDocumentTitle(),
                result.getChunkIndex() + 1,
                chunkText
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

    /**
     * Extract part-number-shaped tokens from a query for hybrid PN lookup.
     *
     * The regex requires: length >= 4, at least one digit (to filter out plain words),
     * starts with an alphanumeric, and contains only alphanumerics + . _ - separators.
     * This catches real-world PN shapes (ABC-123, LJRPNDELA.008, PN_001, 7400.1) while
     * rejecting natural-language words ("documents", "show", "part") that would cause
     * spurious metadata lookups.
     *
     * Returned tokens preserve original case — the PN column in dela_documents stores
     * them as-entered, so case-sensitive LIKE matches the indexer's normalization.
     *
     * @return distinct PN-shaped tokens in order of first appearance; empty list if none
     */
    private List<String> extractPnLikeTokens(String query) {
        List<String> tokens = new ArrayList<>();
        if (query == null || query.isEmpty()) {
            return tokens;
        }
        Set<String> seen = new HashSet<>();
        Matcher m = PN_TOKEN_PATTERN.matcher(query);
        while (m.find()) {
            String token = m.group();
            if (seen.add(token)) {
                tokens.add(token);
            }
        }
        return tokens;
    }
}
