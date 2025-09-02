package com.tiptech.documentationengine.indexing;

import com.tiptech.documentationengine.dto.*;
import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.stream.Collectors;
import java.util.regex.Pattern;

/**
 * Service for indexing and searching documentation
 * Provides full-text search, semantic search, and faceted search capabilities
 */
@Service
public class DocumentIndexingService {
    
    private static final Logger logger = LogManager.getLogger(DocumentIndexingService.class);
    
    // In-memory document index (in production, this would use Elasticsearch or similar)
    private final Map<String, DocumentIndex> documentIndex = new ConcurrentHashMap<>();
    private final Map<String, Set<String>> termToDocuments = new ConcurrentHashMap<>();
    private final Map<String, Map<String, Double>> termFrequency = new ConcurrentHashMap<>();
    
    @Autowired
    private DocumentSemanticAnalyzer semanticAnalyzer;
    
    @Autowired
    private DocumentRankingService rankingService;
    
    /**
     * Index a collection of parsed documents
     */
    public void indexDocuments(List<ParsedDocumentResponse> documents) {
        logger.info("Indexing {} documents", documents.size());
        
        for (ParsedDocumentResponse doc : documents) {
            indexDocument(doc);
        }
        
        logger.info("Successfully indexed {} documents. Total index size: {}", 
                   documents.size(), documentIndex.size());
    }
    
    /**
     * Index a single document
     */
    public void indexDocument(ParsedDocumentResponse document) {
        if (!document.isSuccess()) {
            logger.warn("Skipping indexing of failed document: {}", document.getSourceUrl());
            return;
        }
        
        logger.debug("Indexing document: {} ({})", document.getTitle(), document.getDocumentId());
        
        try {
            // Create document index entry
            DocumentIndex docIndex = new DocumentIndex();
            docIndex.setDocumentId(document.getDocumentId());
            docIndex.setTitle(document.getTitle());
            docIndex.setContent(document.getContent());
            docIndex.setSourceUrl(document.getSourceUrl());
            docIndex.setSourceType(document.getSourceType());
            docIndex.setMetadata(document.getMetadata());
            docIndex.setTags(document.getTags());
            docIndex.setSections(document.getSections());
            docIndex.setLinks(document.getLinks());
            docIndex.setCodeSnippets(document.getCodeSnippets());
            docIndex.setIndexedAt(new Date());
            
            // Extract and index terms
            Set<String> terms = extractTerms(document);
            docIndex.setTerms(terms);
            
            // Calculate TF-IDF weights
            Map<String, Double> termWeights = calculateTermWeights(document.getDocumentId(), terms);
            docIndex.setTermWeights(termWeights);
            
            // Perform semantic analysis
            SemanticFeatures semanticFeatures = semanticAnalyzer.analyzeDocument(document);
            docIndex.setSemanticFeatures(semanticFeatures);
            
            // Store in index
            documentIndex.put(document.getDocumentId(), docIndex);
            
            // Update inverted index
            updateInvertedIndex(document.getDocumentId(), terms);
            
            logger.debug("Successfully indexed document with {} terms", terms.size());
            
        } catch (Exception e) {
            logger.error("Error indexing document {}: {}", document.getDocumentId(), e.getMessage(), e);
        }
    }
    
    /**
     * Search documents using query and filters
     */
    public DocumentSearchResponse searchDocuments(DocumentSearchRequestDTO request) {
        logger.info("Searching documents: query='{}', filters={}", request.getQuery(), request.getFilters());
        
        DocumentSearchResponse response = new DocumentSearchResponse();
        
        try {
            // Step 1: Find candidate documents using inverted index
            Set<String> candidateDocIds = findCandidateDocuments(request.getQuery());
            
            // Step 2: Apply filters
            candidateDocIds = applyFilters(candidateDocIds, request.getFilters());
            
            // Step 3: Score and rank results
            List<DocumentSearchResult> results = scoreAndRankResults(candidateDocIds, request);
            
            // Step 4: Apply pagination
            int totalCount = results.size();
            int offset = request.getOffset();
            int limit = request.getLimit() > 0 ? request.getLimit() : 20;
            
            results = results.stream()
                .skip(offset)
                .limit(limit)
                .collect(Collectors.toList());
            
            response.setResults(results);
            response.setTotalCount(totalCount);
            response.setOffset(offset);
            response.setLimit(limit);
            response.setQuery(request.getQuery());
            response.setSearchTime(System.currentTimeMillis() - request.getStartTime());
            
            // Step 5: Generate facets
            Map<String, Map<String, Integer>> facets = generateFacets(candidateDocIds);
            response.setFacets(facets);
            
            logger.info("Search completed: {} results found in {}ms", 
                       totalCount, response.getSearchTime());
            
        } catch (Exception e) {
            logger.error("Error during document search", e);
            response.setErrorMessage("Search failed: " + e.getMessage());
        }
        
        return response;
    }
    
    /**
     * Get total document count in index
     */
    public int getTotalDocumentCount() {
        return documentIndex.size();
    }
    
    /**
     * Get document counts by type
     */
    public Map<String, Integer> getDocumentCountsByType() {
        Map<String, Integer> counts = new HashMap<>();
        
        documentIndex.values().forEach(doc -> {
            counts.merge(doc.getSourceType(), 1, Integer::sum);
        });
        
        return counts;
    }
    
    /**
     * Extract searchable terms from document
     */
    private Set<String> extractTerms(ParsedDocumentResponse document) {
        Set<String> terms = new HashSet<>();
        
        // Extract from title
        if (document.getTitle() != null) {
            terms.addAll(tokenize(document.getTitle()));
        }
        
        // Extract from content
        if (document.getContent() != null) {
            terms.addAll(tokenize(document.getContent()));
        }
        
        // Extract from section titles
        document.getSections().forEach(section -> {
            if (section.getTitle() != null) {
                terms.addAll(tokenize(section.getTitle()));
            }
            if (section.getContent() != null) {
                terms.addAll(tokenize(section.getContent()));
            }
        });
        
        // Extract from code snippets
        document.getCodeSnippets().forEach(snippet -> {
            if (snippet.getTitle() != null) {
                terms.addAll(tokenize(snippet.getTitle()));
            }
            // Include language as a term
            if (snippet.getLanguage() != null) {
                terms.add("language:" + snippet.getLanguage().toLowerCase());
            }
        });
        
        // Add tags as terms
        document.getTags().forEach(tag -> {
            terms.add("tag:" + tag.toLowerCase());
        });
        
        // Add metadata as terms
        document.getMetadata().forEach((key, value) -> {
            if (value != null) {
                terms.add("meta:" + key + ":" + value.toString().toLowerCase());
            }
        });
        
        return terms;
    }
    
    /**
     * Tokenize text into searchable terms
     */
    private Set<String> tokenize(String text) {
        Set<String> tokens = new HashSet<>();
        
        if (text == null || text.trim().isEmpty()) {
            return tokens;
        }
        
        // Convert to lowercase and split on non-word characters
        String[] words = text.toLowerCase()
            .replaceAll("[^a-zA-Z0-9\\s]", " ")
            .split("\\s+");
        
        for (String word : words) {
            word = word.trim();
            // Skip short words and common stop words
            if (word.length() >= 3 && !isStopWord(word)) {
                tokens.add(word);
                
                // Add partial matches for longer words
                if (word.length() > 6) {
                    tokens.add(word.substring(0, word.length() - 1));
                }
            }
        }
        
        return tokens;
    }
    
    /**
     * Check if word is a common stop word
     */
    private boolean isStopWord(String word) {
        Set<String> stopWords = Set.of(
            "the", "and", "for", "are", "but", "not", "you", "all", "can", "had",
            "her", "was", "one", "our", "out", "day", "get", "has", "him", "his",
            "how", "its", "may", "new", "now", "old", "see", "two", "who", "boy",
            "did", "she", "use", "her", "now", "way", "may", "say", "each", "which",
            "their", "said", "them", "they", "were", "been", "have", "there", "could",
            "other"
        );
        return stopWords.contains(word);
    }
    
    /**
     * Calculate TF-IDF weights for document terms
     */
    private Map<String, Double> calculateTermWeights(String documentId, Set<String> terms) {
        Map<String, Double> weights = new HashMap<>();
        
        int totalDocs = documentIndex.size();
        int docTermCount = terms.size();
        
        for (String term : terms) {
            // Term Frequency (TF)
            double tf = 1.0; // Simple boolean TF for now
            
            // Document Frequency (DF)
            Set<String> docsWithTerm = termToDocuments.getOrDefault(term, new HashSet<>());
            int df = Math.max(1, docsWithTerm.size()); // Avoid division by zero
            
            // Inverse Document Frequency (IDF)
            double idf = Math.log((double) totalDocs / df);
            
            // TF-IDF
            double tfidf = tf * idf;
            weights.put(term, tfidf);
        }
        
        return weights;
    }
    
    /**
     * Update inverted index with document terms
     */
    private void updateInvertedIndex(String documentId, Set<String> terms) {
        for (String term : terms) {
            termToDocuments.computeIfAbsent(term, k -> new HashSet<>()).add(documentId);
        }
    }
    
    /**
     * Find candidate documents using inverted index
     */
    private Set<String> findCandidateDocuments(String query) {
        if (query == null || query.trim().isEmpty()) {
            return documentIndex.keySet();
        }
        
        Set<String> queryTerms = tokenize(query);
        Set<String> candidates = new HashSet<>();
        
        if (queryTerms.isEmpty()) {
            return documentIndex.keySet();
        }
        
        // Find documents containing any query term
        for (String term : queryTerms) {
            Set<String> docsWithTerm = termToDocuments.get(term);
            if (docsWithTerm != null) {
                candidates.addAll(docsWithTerm);
            }
        }
        
        return candidates;
    }
    
    /**
     * Apply search filters to candidate documents
     */
    private Set<String> applyFilters(Set<String> candidates, Map<String, String> filters) {
        if (filters == null || filters.isEmpty()) {
            return candidates;
        }
        
        return candidates.stream()
            .filter(docId -> {
                DocumentIndex doc = documentIndex.get(docId);
                if (doc == null) return false;
                
                // Apply source type filter
                String sourceTypeFilter = filters.get("sourceType");
                if (sourceTypeFilter != null && !sourceTypeFilter.equals(doc.getSourceType())) {
                    return false;
                }
                
                // Apply tag filter
                String tagFilter = filters.get("tag");
                if (tagFilter != null && !doc.getTags().contains(tagFilter)) {
                    return false;
                }
                
                // Apply date range filter
                String dateFromFilter = filters.get("dateFrom");
                String dateToFilter = filters.get("dateTo");
                if (dateFromFilter != null || dateToFilter != null) {
                    // Date filtering logic would go here
                    // For now, skip this filter
                }
                
                return true;
            })
            .collect(Collectors.toSet());
    }
    
    /**
     * Score and rank search results
     */
    private List<DocumentSearchResult> scoreAndRankResults(Set<String> candidateDocIds, DocumentSearchRequestDTO request) {
        List<DocumentSearchResult> results = new ArrayList<>();
        
        Set<String> queryTerms = tokenize(request.getQuery());
        
        for (String docId : candidateDocIds) {
            DocumentIndex doc = documentIndex.get(docId);
            if (doc == null) continue;
            
            DocumentSearchResult result = new DocumentSearchResult();
            result.setDocumentId(docId);
            result.setTitle(doc.getTitle());
            result.setContent(generateSnippet(doc, queryTerms));
            result.setSourceUrl(doc.getSourceUrl());
            result.setSourceType(doc.getSourceType());
            result.setTags(doc.getTags());
            
            // Calculate relevance score
            double score = rankingService.calculateRelevanceScore(doc, queryTerms, request.getQuery());
            result.setRelevanceScore(score);
            
            results.add(result);
        }
        
        // Sort by relevance score (descending)
        results.sort((a, b) -> Double.compare(b.getRelevanceScore(), a.getRelevanceScore()));
        
        return results;
    }
    
    /**
     * Generate content snippet highlighting query terms
     */
    private String generateSnippet(DocumentIndex doc, Set<String> queryTerms) {
        String content = doc.getContent();
        if (content == null || content.isEmpty()) {
            return "";
        }
        
        // Find the best sentence containing query terms
        String[] sentences = content.split("[.!?]+");
        String bestSentence = "";
        int maxTermMatches = 0;
        
        for (String sentence : sentences) {
            int termMatches = 0;
            String lowerSentence = sentence.toLowerCase();
            
            for (String term : queryTerms) {
                if (lowerSentence.contains(term)) {
                    termMatches++;
                }
            }
            
            if (termMatches > maxTermMatches) {
                maxTermMatches = termMatches;
                bestSentence = sentence.trim();
            }
        }
        
        // Limit snippet length
        if (bestSentence.length() > 200) {
            bestSentence = bestSentence.substring(0, 197) + "...";
        }
        
        return bestSentence;
    }
    
    /**
     * Generate search facets
     */
    private Map<String, Map<String, Integer>> generateFacets(Set<String> documentIds) {
        Map<String, Map<String, Integer>> facets = new HashMap<>();
        
        // Source type facet
        Map<String, Integer> sourceTypeFacet = new HashMap<>();
        
        // Tag facet
        Map<String, Integer> tagFacet = new HashMap<>();
        
        for (String docId : documentIds) {
            DocumentIndex doc = documentIndex.get(docId);
            if (doc == null) continue;
            
            // Count source types
            sourceTypeFacet.merge(doc.getSourceType(), 1, Integer::sum);
            
            // Count tags
            doc.getTags().forEach(tag -> tagFacet.merge(tag, 1, Integer::sum));
        }
        
        facets.put("sourceType", sourceTypeFacet);
        facets.put("tags", tagFacet);
        
        return facets;
    }
}