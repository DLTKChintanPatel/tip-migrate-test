package com.tiptech.dela.service;

import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.scheduling.annotation.Async;

import java.util.List;
import java.util.Map;

/**
 * DelaDocumentIndexingService - Async Document Indexing
 *
 * Indexes TIP documents by:
 * 1. Extracting text content
 * 2. Chunking into embed-able segments
 * 3. Generating embeddings (via Spring AI)
 * 4. Storing in vector database
 * 5. Storing metadata in SQLite
 *
 * Runs asynchronously to not block TIP document workflows.
 *
 * Implements PBI 2491390: TIP Document Lifecycle Hooks Integration
 *
 * @author Ramesh
 * @version 1.0.0
 */
public class DelaDocumentIndexingService {

    private static final Logger logger = LogManager.getLogger(DelaDocumentIndexingService.class);

    private VectorStore vectorStore;
    private DelaDocumentExtractionService extractionService;
    private DelaSQLiteRepository sqliteRepository;

    /**
     * Index a document asynchronously
     * Called from TIP document lifecycle hooks
     *
     * @param dmsn TIP Document Management Serial Number
     * @param tipMetadata Document metadata from TIP
     */
    @Async("delaAsyncExecutor")
    public void indexDocument(String dmsn, Map<String, Object> tipMetadata) {
        long startTime = System.currentTimeMillis();

        try {
            logger.info("Starting document indexing for DMSN: {}", dmsn);

            // Step 1: Extract document content
            List<Document> documents = extractionService.extractFromBlob(dmsn, tipMetadata);

            if (documents == null || documents.isEmpty()) {
                logger.warn("No content extracted for DMSN: {}", dmsn);
                sqliteRepository.markDocumentAsFailed(dmsn, "No content extracted");
                return;
            }

            // Step 2: Save metadata to SQLite
            sqliteRepository.saveDocumentMetadata(dmsn, tipMetadata, documents.size());

            // Step 3: Add documents to vector store (generates embeddings automatically)
            if (vectorStore != null) {
                vectorStore.add(documents);
                logger.info("Added {} document chunks to vector store for DMSN: {}",
                    documents.size(), dmsn);
            } else {
                logger.warn("VectorStore not configured, skipping vector indexing");
            }

            long processingTime = System.currentTimeMillis() - startTime;
            logger.info("Document indexed successfully for DMSN: {} ({} ms)",
                dmsn, processingTime);

        } catch (Exception e) {
            logger.error("Failed to index document DMSN: {}", dmsn, e);
            sqliteRepository.markDocumentAsFailed(dmsn, e.getMessage());
        }
    }

    /**
     * Remove document from index
     * Called when document is deleted or voided in TIP
     */
    @Async("delaAsyncExecutor")
    public void removeDocument(String dmsn) {
        try {
            logger.info("Removing document from index: {}", dmsn);

            // Remove from vector store
            if (vectorStore != null) {
                vectorStore.delete(List.of(dmsn));
            }

            // Remove from SQLite
            sqliteRepository.deleteDocument(dmsn);

            logger.info("Document removed from index: {}", dmsn);

        } catch (Exception e) {
            logger.error("Failed to remove document: {}", dmsn, e);
        }
    }

    // Setters for Spring XML configuration

    public void setVectorStore(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    public void setExtractionService(DelaDocumentExtractionService extractionService) {
        this.extractionService = extractionService;
    }

    public void setSqliteRepository(DelaSQLiteRepository sqliteRepository) {
        this.sqliteRepository = sqliteRepository;
    }
}
