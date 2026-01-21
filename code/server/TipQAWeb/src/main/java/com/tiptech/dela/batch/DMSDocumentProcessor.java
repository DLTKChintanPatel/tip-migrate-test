package com.tiptech.dela.batch;

import com.tiptech.dela.service.DGPTService;
import com.tiptech.dela.service.DelaDocumentIndexingService;
import com.tiptech.tipqadatamodel.dto.AttachmentResponseDTO;
import com.tiptech.tipqaservices.service.AttachmentsService;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.tika.Tika;
import org.springframework.batch.item.ItemProcessor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

import java.io.ByteArrayInputStream;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.*;

/**
 * Timeout wrapper for document processing operations
 */
class ProcessingTimeoutException extends Exception {
    public ProcessingTimeoutException(String message) {
        super(message);
    }
}

/**
 * Exception for document processing failures (empty content, extraction failures, etc.)
 * This allows Spring Batch skip/retry mechanisms to work correctly.
 */
class DocumentProcessingException extends Exception {
    public DocumentProcessingException(String message) {
        super(message);
    }
}

/**
 * Processes DMS documents: extracts text, chunks, generates embeddings
 *
 * Uses existing TIP services for document retrieval and DELA services
 * for chunking and embedding generation.
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
@Component
@Lazy
public class DMSDocumentProcessor implements ItemProcessor<DmsDocument, ProcessedDocument> {

    private static final Logger logger = LogManager.getLogger(DMSDocumentProcessor.class);

    @Autowired
    private AttachmentsService attachmentsService;

    @Autowired
    private DelaDocumentIndexingService indexingService;

    @Autowired
    private DGPTService dgptService;

    @Autowired
    private ErrorLogger errorLogger;

    @Value("${dms.sync.dgpt.user.email:rameshkumars@deltek.com}")
    private String dgptUserEmail;

    @Value("${dms.sync.text.chunk.size:1024}")
    private int chunkSize;

    @Value("${dms.sync.chunk.overlap:256}")
    private int chunkOverlap;

    @Value("${dms.sync.max.text.length:10000000}")
    private int maxTextLength;

    @Value("${dms.sync.document.timeout.seconds:300}")
    private int documentTimeoutSeconds;

    private final Tika tika = new Tika();
    private final ExecutorService timeoutExecutor = Executors.newCachedThreadPool();

    @Override
    public ProcessedDocument process(DmsDocument doc) throws Exception {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("DEBUG: PROCESSOR.process() CALLED");
        logger.info("DEBUG: Processor instance hash: {}", this.hashCode());
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("PROCESSOR: Processing DMSN:{}, BU:{}, Rev:{} (Timeout: {}s)",
            doc.getDmsn(), doc.getBusinessUnit(), doc.getDocRev(), documentTimeoutSeconds);
        logger.info("  └─ Retrieving document: {}", doc.getFilename());

        // Wrap entire processing in timeout protection
        Future<ProcessedDocument> future = timeoutExecutor.submit(() -> processDocumentWithTimeout(doc));

        try {
            return future.get(documentTimeoutSeconds, TimeUnit.SECONDS);
        } catch (TimeoutException e) {
            future.cancel(true);
            String errorMsg = String.format("Document processing timeout after %d seconds", documentTimeoutSeconds);
            logger.error("  └─ ✗ TIMEOUT: {}", errorMsg);
            errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "TIMEOUT", errorMsg);
            throw new ProcessingTimeoutException(errorMsg);
        } catch (ExecutionException e) {
            Throwable cause = e.getCause();
            logger.error("  └─ ✗ FAILED: {}", cause.getMessage());
            throw (Exception) cause;
        } catch (InterruptedException e) {
            future.cancel(true);
            Thread.currentThread().interrupt();
            throw new Exception("Processing interrupted", e);
        }
    }

    /**
     * Process document with all steps (called within timeout wrapper)
     */
    private ProcessedDocument processDocumentWithTimeout(DmsDocument doc) throws Exception {
        try {
            // 1. Retrieve document content from DMS
            byte[] content = retrieveDocumentContent(doc);
            if (content == null || content.length == 0) {
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "EMPTY_CONTENT",
                    "No content retrieved from AttachmentsService");
                throw new DocumentProcessingException("No content retrieved from AttachmentsService");
            }

            logger.info("  └─ Retrieved {} bytes", content.length);

            // 2. Extract text using Apache Tika
            logger.info("  └─ Extracting text with Apache Tika...");
            String extractedText = extractText(content);

            if (extractedText == null || extractedText.trim().isEmpty()) {
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "EXTRACTION_FAILED",
                    "No text extracted from document");
                throw new DocumentProcessingException("No text extracted from document");
            }

            // Truncate if too long
            if (extractedText.length() > maxTextLength) {
                logger.warn("  └─ Text truncated from {} to {} characters",
                    extractedText.length(), maxTextLength);
                extractedText = extractedText.substring(0, maxTextLength);
            }

            logger.info("  └─ Extracted {} characters", extractedText.length());

            // 3. Chunk document using existing service
            logger.info("  └─ Chunking document (size:{}, overlap:{})...", chunkSize, chunkOverlap);
            List<String> chunks = indexingService.chunkDocument(extractedText, chunkSize, chunkOverlap);
            logger.info("  └─ Generated {} chunks", chunks.size());

            if (chunks.isEmpty()) {
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "CHUNKING_FAILED",
                    "No chunks generated");
                throw new DocumentProcessingException("No chunks generated");
            }

            // 4. Generate embeddings for each chunk
            logger.info("  └─ Generating embeddings via DGPT...");
            List<List<Double>> embeddings = new ArrayList<>();

            for (int i = 0; i < chunks.size(); i++) {
                try {
                    logger.debug("  └─ Embedding chunk {}/{} ({} dims)", i + 1, chunks.size(), 3072);

                    List<Double> embedding = dgptService.getEmbeddings(
                        dgptUserEmail,
                        chunks.get(i),
                        "dms-batch-sync"
                    );

                    if (embedding == null || embedding.size() != 3072) {
                        throw new RuntimeException("Invalid embedding size: " +
                            (embedding != null ? embedding.size() : "null"));
                    }

                    embeddings.add(embedding);

                    // Rate limiting (50 req/sec = 20ms delay)
                    if (i < chunks.size() - 1) {
                        Thread.sleep(20);
                    }

                } catch (Exception e) {
                    errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "EMBEDDING_FAILED",
                        String.format("Chunk %d/%d: %s", i + 1, chunks.size(), e.getMessage()));
                    throw e;
                }
            }

            logger.info("  └─ ✓ All embeddings generated ({} chunks)", embeddings.size());

            // 5. Create processed document
            ProcessedDocument processed = new ProcessedDocument();
            processed.setDmsn(doc.getDmsn());
            processed.setBusinessUnit(doc.getBusinessUnit());
            processed.setDocRev(doc.getDocRev());
            processed.setSourceDocument(doc);
            processed.setChunks(chunks);
            processed.setEmbeddings(embeddings);

            return processed;

        } catch (Exception e) {
            logger.error("  └─ ✗ FAILED: {}", e.getMessage());
            errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "PROCESSING_FAILED", e.getMessage());
            throw e;
        }
    }

    /**
     * Retrieve document content from DMS via AttachmentsService
     */
    private byte[] retrieveDocumentContent(DmsDocument doc) throws Exception {
        try {
            AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(
                doc.getDmsn(),
                doc.getDocRev(),
                doc.getFilename(),
                doc.getBusinessUnit(),
                true,
                doc.getDocumentStoredAs()
            );

            return attachment != null ? attachment.getAttachment() : null;

        } catch (Exception e) {
            logger.error("Failed to retrieve document content: {}", e.getMessage());
            throw e;
        }
    }

    /**
     * Extract text from document bytes using Apache Tika
     */
    private String extractText(byte[] content) throws Exception {
        try {
            return tika.parseToString(new ByteArrayInputStream(content));
        } catch (Exception e) {
            logger.error("Text extraction failed: {}", e.getMessage());
            throw e;
        }
    }
}
