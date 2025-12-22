package com.tiptech.dela.service;

import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.Async;

import jakarta.annotation.PostConstruct;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.CompletableFuture;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * DelaDocumentIndexingService - Document Indexing with AI Embeddings
 *
 * MIGRATION v2.0.0: Uses AIProviderFactory for multi-provider embedding support
 *
 * Handles automatic document indexing with configurable embedding provider:
 * - Document chunking (configurable size and overlap)
 * - Batch processing with rate limiting
 * - Embedding generation via configured provider (DGPT/OpenAI/Azure/Bedrock/Anthropic)
 * - Storage in Vectorlite HNSW index
 *
 * Phase 3A Week 2: Document Indexing Implementation
 *
 * @author Ramesh
 * @version 2.0.0
 */
public class DelaDocumentIndexingService {

    private static final Logger logger = LogManager.getLogger(DelaDocumentIndexingService.class);

    // MIGRATION v2.0.0: Using AIProviderFactory for multi-provider support
    // Old: DGPTService dgptService (direct DGPT dependency - kept commented for reference)
    // private DGPTService dgptService;

    private com.tiptech.dela.provider.AIProviderFactory aiProviderFactory;
    private DelaSQLiteRepository sqliteRepository;

    @Value("${dela.dgpt.chunk.size:1024}")
    private int chunkSize;

    @Value("${dela.dgpt.chunk.overlap:256}")
    private int chunkOverlap;

    @Value("${dela.dgpt.indexing.batch.size:100}")
    private int batchSize;

    // Rate limiting: 50 requests/sec to DGPT
    private static final int MAX_REQUESTS_PER_SECOND = 50;
    private static final long DELAY_BETWEEN_REQUESTS_MS = 1000 / MAX_REQUESTS_PER_SECOND;

    @PostConstruct
    public void validateConfiguration() {
        // Validate chunking configuration
        if (chunkSize <= 0) {
            logger.warn("Invalid chunk size: {}. Using default 1024", chunkSize);
            chunkSize = 1024;
        }

        if (chunkOverlap < 0) {
            logger.warn("Negative chunk overlap: {}. Using 0", chunkOverlap);
            chunkOverlap = 0;
        }

        // Overlap should be less than chunk size to ensure progress
        if (chunkOverlap >= chunkSize) {
            logger.warn("Chunk overlap ({}) >= chunk size ({}). Reducing overlap to 50% of chunk size",
                chunkOverlap, chunkSize);
            chunkOverlap = chunkSize / 2;
        }

        logger.info("DELA Document Indexing Service configured:");
        logger.info("  - Chunk size: {} characters", chunkSize);
        logger.info("  - Chunk overlap: {} characters ({} % of chunk size)",
            chunkOverlap, (chunkOverlap * 100 / chunkSize));
        logger.info("  - Batch size: {} documents", batchSize);
    }

    /**
     * Index a single document with embeddings
     *
     * @param userEmail User email for DGPT authentication
     * @param dmsn Document Management Serial Number
     * @param documentContent Full text content of the document
     * @param metadata Document metadata (businessUnit, fileName, etc.)
     * @return Number of chunks indexed
     */
    public int indexDocument(String userEmail, String dmsn, String documentContent, Map<String, Object> metadata) {
        try {
            logger.info("Starting indexing for document DMSN: {}", dmsn);

            // Step 1: Chunk the document
            List<String> chunks = chunkDocument(documentContent, chunkSize, chunkOverlap);
            logger.info("Document {} chunked into {} pieces", dmsn, chunks.size());

            // Step 2: Generate embeddings for each chunk and store
            int indexedChunks = 0;
            for (int i = 0; i < chunks.size(); i++) {
                try {
                    String chunk = chunks.get(i);

                    // MIGRATION v2.0.0: Generate embedding via configured provider
                    // OLD: List<Double> embedding = dgptService.getEmbeddings(userEmail, chunk, "document-indexing");
                    com.tiptech.dela.model.ai.AIEmbeddingRequest embeddingRequest =
                        new com.tiptech.dela.model.ai.AIEmbeddingRequest(userEmail, chunk, "document-indexing");

                    com.tiptech.dela.provider.AIProviderService embeddingProvider =
                        aiProviderFactory.getEmbeddingProvider();
                    com.tiptech.dela.model.ai.AIEmbeddingResponse embeddingResponse =
                        embeddingProvider.getEmbeddings(embeddingRequest);

                    List<Double> embedding = embeddingResponse.getEmbedding();

                    // MULTI-DIMENSION SUPPORT (v2.0.0): Validate embedding dimension
                    if (embedding == null) {
                        logger.error("Null embedding received for chunk {} of document {}", i, dmsn);
                        continue;
                    }

                    // Validate the embedding dimension is supported
                    try {
                        sqliteRepository.validateEmbeddingDimension(embedding);
                        logger.debug("Chunk {} embedding validated: {}d dimensions", i, embedding.size());
                    } catch (IllegalArgumentException e) {
                        logger.error("Invalid embedding dimension for chunk {} of document {}: {}",
                            i, dmsn, e.getMessage());
                        continue;
                    }

                    // Insert embedding into dimension-specific Vectorlite HNSW table
                    long embeddingRowId = sqliteRepository.insertEmbedding(embedding);

                    // Save document chunk with link to embedding
                    String chunkId = UUID.randomUUID().toString();
                    sqliteRepository.saveDocumentChunk(
                        chunkId,
                        dmsn,
                        i,
                        chunk,
                        chunk.length(),
                        String.valueOf(embeddingRowId)
                    );

                    indexedChunks++;

                    // Clear embedding from memory immediately
                    embedding.clear();
                    embedding = null;

                    // Suggest GC every 10 chunks to prevent OOM
                    if (i % 10 == 0 && i > 0) {
                        System.gc();
                    }

                    // Rate limiting - delay between requests
                    if (i < chunks.size() - 1) {
                        Thread.sleep(DELAY_BETWEEN_REQUESTS_MS);
                    }

                } catch (Exception e) {
                    logger.error("Failed to index chunk {} of document {}: {}", i, dmsn, e.getMessage());
                    // Continue with next chunk instead of failing entire document
                }
            }

            // Step 3: Update document metadata with chunk count
            sqliteRepository.saveDocumentMetadata(dmsn, metadata, indexedChunks);

            // Clear chunks list to free memory
            chunks.clear();
            chunks = null;

            logger.info("Successfully indexed {} chunks for document {}", indexedChunks, dmsn);
            return indexedChunks;

        } catch (Exception e) {
            logger.error("Failed to index document {}: {}", dmsn, e.getMessage(), e);
            sqliteRepository.markDocumentAsFailed(dmsn, e.getMessage());
            return 0;
        }
    }

    /**
     * Index multiple documents in batch with progress tracking
     *
     * @param userEmail User email for DGPT authentication
     * @param documents List of documents to index (Map with dmsn, content, metadata)
     * @return Batch indexing result with statistics
     */
    public Map<String, Object> indexDocumentsBatch(String userEmail, List<Map<String, Object>> documents) {
        logger.info("Starting batch indexing for {} documents", documents.size());

        AtomicInteger successCount = new AtomicInteger(0);
        AtomicInteger failureCount = new AtomicInteger(0);
        AtomicInteger totalChunks = new AtomicInteger(0);
        long startTime = System.currentTimeMillis();

        // Process documents in parallel batches
        List<CompletableFuture<Void>> futures = new ArrayList<>();

        for (int i = 0; i < documents.size(); i += batchSize) {
            int batchEnd = Math.min(i + batchSize, documents.size());
            List<Map<String, Object>> batch = documents.subList(i, batchEnd);

            CompletableFuture<Void> future = CompletableFuture.runAsync(() -> {
                for (Map<String, Object> doc : batch) {
                    try {
                        String dmsn = (String) doc.get("dmsn");
                        String content = (String) doc.get("content");
                        @SuppressWarnings("unchecked")
                        Map<String, Object> metadata = (Map<String, Object>) doc.get("metadata");

                        int chunksIndexed = indexDocument(userEmail, dmsn, content, metadata);

                        if (chunksIndexed > 0) {
                            successCount.incrementAndGet();
                            totalChunks.addAndGet(chunksIndexed);
                        } else {
                            failureCount.incrementAndGet();
                        }

                    } catch (Exception e) {
                        logger.error("Error processing document in batch: {}", e.getMessage());
                        failureCount.incrementAndGet();
                    }
                }
            });

            futures.add(future);
        }

        // Wait for all batches to complete
        CompletableFuture.allOf(futures.toArray(new CompletableFuture[0])).join();

        long endTime = System.currentTimeMillis();
        long durationMs = endTime - startTime;

        // Build result summary
        Map<String, Object> result = new HashMap<>();
        result.put("totalDocuments", documents.size());
        result.put("successCount", successCount.get());
        result.put("failureCount", failureCount.get());
        result.put("totalChunks", totalChunks.get());
        result.put("durationMs", durationMs);
        result.put("avgTimePerDocMs", documents.size() > 0 ? durationMs / documents.size() : 0);

        logger.info("Batch indexing complete: {} success, {} failed, {} total chunks, {} ms",
            successCount.get(), failureCount.get(), totalChunks.get(), durationMs);

        return result;
    }

    /**
     * Chunk document text into overlapping segments
     *
     * @param text Full document text
     * @param chunkSize Size of each chunk in characters
     * @param overlap Overlap between consecutive chunks in characters
     * @return List of text chunks
     */
    public List<String> chunkDocument(String text, int chunkSize, int overlap) {
        List<String> chunks = new ArrayList<>();

        if (text == null || text.isEmpty()) {
            return chunks;
        }

        int start = 0;
        int textLength = text.length();

        while (start < textLength) {
            int end = Math.min(start + chunkSize, textLength);

            // Try to find a natural break point (sentence end) near the chunk boundary
            if (end < textLength) {
                // Look for sentence endings within last 100 chars
                int searchStart = Math.max(end - 100, start);
                int lastPeriod = text.lastIndexOf('.', end);
                int lastQuestion = text.lastIndexOf('?', end);
                int lastExclamation = text.lastIndexOf('!', end);
                int lastNewline = text.lastIndexOf('\n', end);

                int breakPoint = Math.max(
                    Math.max(lastPeriod, lastQuestion),
                    Math.max(lastExclamation, lastNewline)
                );

                if (breakPoint > searchStart) {
                    end = breakPoint + 1; // Include the punctuation
                }
            }

            String chunk = text.substring(start, end).trim();

            if (!chunk.isEmpty()) {
                chunks.add(chunk);
            }

            // Move start position with overlap
            int nextStart = end - overlap;

            // CRITICAL: Prevent infinite loop - ensure we always move forward
            if (nextStart <= start) {
                // If overlap is too large relative to chunk size,
                // move forward by at least 50% of intended chunk size or 100 chars (whichever is larger)
                // This ensures meaningful progress while still allowing some overlap
                int minProgress = Math.max(chunkSize / 2, 100);
                nextStart = start + minProgress;

                logger.debug("Overlap {} too large for chunk ending at {}. Moving forward by {} chars",
                    overlap, end, minProgress);
            }

            start = nextStart;

            // Safety check: prevent infinite loops
            if (start >= textLength) {
                break;
            }

            // Safety check: prevent runaway chunking (max 10000 chunks for any document)
            if (chunks.size() >= 10000) {
                logger.error("SAFETY LIMIT: Document chunking exceeded 10000 chunks, stopping to prevent OOM");
                break;
            }
        }

        logger.debug("Chunked {} characters into {} chunks (size: {}, overlap: {})",
            textLength, chunks.size(), chunkSize, overlap);

        return chunks;
    }

    /**
     * Remove document from index
     * Called when document is deleted or voided in TIP
     */
    @Async("delaAsyncExecutor")
    public void removeDocument(String dmsn) {
        try {
            logger.info("Removing document from index: {}", dmsn);

            // Remove from SQLite (cascades to chunks and embeddings)
            sqliteRepository.deleteDocument(dmsn);

            logger.info("Document removed from index: {}", dmsn);

        } catch (Exception e) {
            logger.error("Failed to remove document: {}", dmsn, e);
        }
    }

    /**
     * Get indexing statistics from repository
     *
     * @return Map with indexing statistics
     */
    public Map<String, Object> getIndexingStats() {
        return sqliteRepository.getIndexingStats();
    }

    /**
     * Check if AI embedding provider is available
     *
     * MIGRATION v2.0.0: Now checks configured embedding provider, not just DGPT
     *
     * @param userEmail User email for authentication
     * @return true if embedding provider is available
     */
    public boolean isDGPTAvailable(String userEmail) {
        try {
            // MIGRATION v2.0.0: Check if embedding provider is available
            // OLD: return dgptService.getCapabilities(userEmail) != null;
            com.tiptech.dela.provider.AIProviderService embeddingProvider =
                aiProviderFactory.getEmbeddingProvider();

            // Try a simple embedding request to verify availability
            com.tiptech.dela.model.ai.AIEmbeddingRequest testRequest =
                new com.tiptech.dela.model.ai.AIEmbeddingRequest(userEmail, "test", "availability-check");
            com.tiptech.dela.model.ai.AIEmbeddingResponse response =
                embeddingProvider.getEmbeddings(testRequest);

            return response != null && response.getEmbedding() != null;
        } catch (Exception e) {
            logger.warn("AI embedding provider not available: {}", e.getMessage());
            return false;
        }
    }

    /**
     * Check if Vectorlite extension is loaded
     *
     * @return true if vector extension is available
     */
    public boolean isVectorExtensionAvailable() {
        return sqliteRepository.isVectorExtensionLoaded();
    }

    // Setters for Spring XML configuration

    // MIGRATION v2.0.0: New setter for AIProviderFactory
    public void setAiProviderFactory(com.tiptech.dela.provider.AIProviderFactory aiProviderFactory) {
        this.aiProviderFactory = aiProviderFactory;
    }

    // OLD: Keep commented for Spring XML migration reference
    // public void setDgptService(DGPTService dgptService) {
    //     this.dgptService = dgptService;
    // }

    public void setSqliteRepository(DelaSQLiteRepository sqliteRepository) {
        this.sqliteRepository = sqliteRepository;
    }

    public void setChunkSize(int chunkSize) {
        this.chunkSize = chunkSize;
    }

    public void setChunkOverlap(int chunkOverlap) {
        this.chunkOverlap = chunkOverlap;
    }

    public void setBatchSize(int batchSize) {
        this.batchSize = batchSize;
    }
}
