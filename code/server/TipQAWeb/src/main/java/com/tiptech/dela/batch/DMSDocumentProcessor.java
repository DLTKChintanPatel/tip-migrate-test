package com.tiptech.dela.batch;

import com.tiptech.dela.provider.AIProviderFactory;
import com.tiptech.dela.provider.AIProviderService;
import com.tiptech.dela.model.ai.AIBatchEmbeddingRequest;
import com.tiptech.dela.model.ai.AIBatchEmbeddingResponse;

import com.tiptech.dela.service.DelaDocumentIndexingService;
import com.tiptech.dela.parser.ParserRegistry;
import com.tiptech.dela.parser.ParsedDocument;
import com.tiptech.dela.parser.ParseException;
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
import java.util.List;
import java.util.concurrent.Executors;
import java.util.concurrent.ExecutionException;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Future;
import java.util.concurrent.TimeoutException;
import java.util.concurrent.TimeUnit;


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

    // Use AIProviderFactory for fast batch embeddings
    @Autowired
    private AIProviderFactory aiProviderFactory;

    @Autowired
    private ErrorLogger errorLogger;

    // CRITICAL FIX: Use ParserRegistry for all document types (including images with OCR)
    // This ensures DMS batch processing uses the same parser infrastructure as UI uploads
    @Autowired
    private ParserRegistry parserRegistry;

    @Value("${dms.sync.text.chunk.size:1024}")
    private int chunkSize;

    @Value("${dms.sync.chunk.overlap:256}")
    private int chunkOverlap;

    @Value("${dms.sync.max.text.length:10000000}")
    private int maxTextLength;

    @Value("${dms.sync.document.timeout.seconds:300}")
    private int documentTimeoutSeconds;

    private final Tika tika = new Tika();

    // Bounded thread pool to prevent thread explosion in multi-threaded batch processing
    // Max threads = CPU count (prevents 40+ thread creation that caused classloader conflicts)
    private final ExecutorService timeoutExecutor = Executors.newFixedThreadPool(
        Math.min(Runtime.getRuntime().availableProcessors(), 8),
        r -> {
            Thread t = new Thread(r, "DMSTimeout-" + System.nanoTime());
            t.setDaemon(true);  // Don't block JVM shutdown
            return t;
        }
    );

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
            // CRITICAL FIX: Log error BEFORE re-throwing to ensure it's captured
            // ExecutionException wraps the actual exception from the executor thread
            Throwable cause = e.getCause();
            String errorMsg = cause.getMessage() != null ? cause.getMessage() : cause.getClass().getSimpleName();

            // Log with full stack trace for debugging
            logger.error("  └─ ✗ EXECUTION FAILED: DMSN:{}, BU:{}, File:{}, Error:{}",
                doc.getDmsn(), doc.getBusinessUnit(), doc.getFilename(), errorMsg);
            logger.error("  └─ ✗ Stack trace:", cause);

            // Ensure error is logged before skip listener (multi-threading safety)
            errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "EXECUTION_FAILED", errorMsg);

            // Re-throw to trigger Spring Batch skip mechanism.
            // cause may be an Error (e.g. NoClassDefFoundError) which cannot be cast to Exception.
            if (cause instanceof Exception) {
                throw (Exception) cause;
            } else {
                throw new RuntimeException("JVM error during document processing: " + errorMsg, cause);
            }
        } catch (InterruptedException e) {
            future.cancel(true);
            String errorMsg = "Processing interrupted: " + e.getMessage();
            logger.error("  └─ ✗ INTERRUPTED: DMSN:{}, BU:{}, File:{}",
                doc.getDmsn(), doc.getBusinessUnit(), doc.getFilename());
            errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "INTERRUPTED", errorMsg);
            Thread.currentThread().interrupt();
            throw new Exception(errorMsg, e);
        }
    }

    /**
     * Process document with all steps (called within timeout wrapper)
     */
    private ProcessedDocument processDocumentWithTimeout(DmsDocument doc) throws Exception {
        try {
            // 1. Retrieve document content from DMS
            logger.info("  └─ Calling attachmentsService.getDMDocumentFile() for DMSN:{}, File:{}",
                doc.getDmsn(), doc.getFilename());

            byte[] content = retrieveDocumentContent(doc);

            logger.info("  └─ attachmentsService returned: content {} null, length: {}",
                content == null ? "IS" : "is NOT",
                content != null ? content.length : 0);

            if (content == null || content.length == 0) {
                String errorMsg = "No content retrieved from " + doc.getFilename();
                logger.error("  └─ ✗ EMPTY CONTENT: DMSN:{}, BU:{}, File:{}",
                    doc.getDmsn(), doc.getBusinessUnit(), doc.getFilename());
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "EMPTY_CONTENT", errorMsg);
                throw new DocumentProcessingException(errorMsg);
            }

            logger.info("  └─ Retrieved {} bytes", content.length);

            // 2. Extract text using ParserRegistry (supports ALL formats including images with OCR)
            // CRITICAL FIX: Use same parser infrastructure as UI uploads for consistency
            // - Standard documents (PDF, DOCX, TXT, HTML, PPT) → TikaFallbackParser (same Tika code as before)
            // - Images (JPG, PNG, etc.) → ImageOCRParser (NEW: OCR support)
            // - Excel files → ExcelStructuredParser (better structured extraction)
            // - Email files → EmailParser/MsgParser (specialized email handling)
            logger.info("  └─ Extracting text using ParserRegistry (filename: {})...", doc.getFilename());
            String extractedText = extractTextWithParser(content, doc.getFilename());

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

            // JMW-0002: Append part number enrichment chunk so vector search can find this
            // document via queries like "show me documents for part ABC-123".
            // The part number is stored in metadata too (for export control at query time),
            // but it must also appear in the embedded text to be vector-searchable.
            if (doc.getPartNumbers() != null && !doc.getPartNumbers().isEmpty()) {
                String enrichmentChunk = "[Associated Part Numbers: " + doc.getPartNumbers() + "]";
                chunks.add(enrichmentChunk);
                logger.info("  └─ Added part number enrichment chunk for DMSN:{}: {}", doc.getDmsn(), enrichmentChunk);
            }

            // 4. Generate embeddings for ALL chunks in ONE batch call (100x faster!)
            logger.info("  └─ Generating embeddings (batch: {} chunks)...", chunks.size());
            long embeddingStart = System.currentTimeMillis();

            List<List<Double>> embeddings;
            try {
                // Get configured embedding provider (OpenAI, Azure, Bedrock, etc.)
                AIProviderService embeddingProvider = aiProviderFactory.getEmbeddingProvider();

                // Create batch embedding request for ALL chunks at once
                AIBatchEmbeddingRequest request = new AIBatchEmbeddingRequest();
                request.setTexts(chunks);  // Pass ALL chunks in single request
                request.setFeatureTag("dms-batch-sync");  // For tracking/analytics

                // Generate ALL embeddings in ONE API call (batch processing)
                AIBatchEmbeddingResponse response = embeddingProvider.getBatchEmbeddings(request);
                embeddings = response.getEmbeddings();

                // Validate response size matches input
                if (embeddings == null || embeddings.size() != chunks.size()) {
                    throw new RuntimeException(String.format(
                        "Batch embedding size mismatch: expected %d chunks, got %d embeddings",
                        chunks.size(),
                        embeddings != null ? embeddings.size() : 0
                    ));
                }

                // Verify embedding dimensions
                int expectedDimensions = embeddingProvider.getEmbeddingDimension();
                for (int i = 0; i < embeddings.size(); i++) {
                    List<Double> embedding = embeddings.get(i);
                    if (embedding == null || embedding.size() != expectedDimensions) {
                        throw new RuntimeException(String.format(
                            "Invalid embedding dimensions for chunk %d/%d: expected %d, got %s",
                            i + 1, chunks.size(),
                            expectedDimensions,
                            embedding != null ? embedding.size() : "null"
                        ));
                    }
                }

            } catch (Exception e) {
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "EMBEDDING_FAILED",
                    String.format("Batch embedding failed for %d chunks: %s", chunks.size(), e.getMessage()));
                throw e;
            }

            long embeddingDuration = System.currentTimeMillis() - embeddingStart;
            double msPerChunk = (double) embeddingDuration / chunks.size();
            logger.info("  └─ ✓ All embeddings generated ({} chunks in {}ms, {:.1f}ms/chunk)",
                embeddings.size(), embeddingDuration, msPerChunk);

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
     *
     * CRITICAL: This method wraps the attachmentsService call with comprehensive
     * exception handling to prevent silent failures in multi-threaded execution.
     */
    private byte[] retrieveDocumentContent(DmsDocument doc) throws Exception {
        try {
            logger.debug("  └─ Calling attachmentsService.getDMDocumentFile():");
            logger.debug("      DMSN: {}", doc.getDmsn());
            logger.debug("      DocRev: {}", doc.getDocRev());
            logger.debug("      Filename: {}", doc.getFilename());
            logger.debug("      BusinessUnit: {}", doc.getBusinessUnit());
            logger.debug("      DocumentStoredAs: {}", doc.getDocumentStoredAs());

            AttachmentResponseDTO attachment = attachmentsService.getDMDocumentFile(
                doc.getDmsn(),
                doc.getDocRev(),
                doc.getFilename(),
                doc.getBusinessUnit(),
                true,
                doc.getDocumentStoredAs()
            );

            if (attachment == null) {
                logger.warn("  └─ attachmentsService returned NULL for DMSN:{}, File:{}",
                    doc.getDmsn(), doc.getFilename());
                return null;
            }

            byte[] content = attachment.getAttachment();
            if (content == null) {
                logger.warn("  └─ attachment.getAttachment() returned NULL for DMSN:{}, File:{}",
                    doc.getDmsn(), doc.getFilename());
            }

            return content;

        } catch (Exception e) {
            // CRITICAL: Log full exception details before re-throwing
            logger.error("  └─ ✗ RETRIEVAL EXCEPTION: DMSN:{}, BU:{}, File:{}",
                doc.getDmsn(), doc.getBusinessUnit(), doc.getFilename());
            logger.error("  └─ ✗ Exception type: {}", e.getClass().getName());
            logger.error("  └─ ✗ Exception message: {}", e.getMessage());
            logger.error("  └─ ✗ Full stack trace:", e);

            // Log to error file for tracking
            errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(),
                "RETRIEVAL_FAILED", e.getClass().getSimpleName() + ": " + e.getMessage());

            throw e;
        }
    }

    /**
     * Extract text from document bytes using ParserRegistry.
     *
     * This method uses the same parser infrastructure as UI uploads, ensuring
     * consistent behavior across all document processing flows.
     *
     * Supports:
     * - Standard documents (PDF, DOCX, TXT, HTML, PPT) → TikaFallbackParser (same Tika code)
     * - Images (JPG, PNG, TIFF, BMP, GIF) → ImageOCRParser (with Tesseract OCR)
     * - Excel files (.xlsx, .xls) → ExcelStructuredParser (structured extraction)
     * - Email files (.eml, .msg) → EmailParser/MsgParser (specialized handling)
     * - Scanned PDFs → ScannedPDFParser (with OCR if needed)
     *
     * CRITICAL FIX: This replaces direct Tika usage to enable OCR for image files
     * Bug: DMS indexing failed for images with "No text extracted from document"
     * Fix: Use ParserRegistry which automatically selects ImageOCRParser for images
     *
     * @param content document bytes
     * @param fileName original filename (used for parser selection)
     * @return extracted text
     * @throws Exception if parsing fails
     */
    private String extractTextWithParser(byte[] content, String fileName) throws Exception {
        try {
            // Detect MIME type for parser selection
            String mimeType = tika.detect(content);
            logger.debug("  └─ Detected MIME type: {} for file: {}", mimeType, fileName);

            // Use ParserRegistry to find and execute the best parser
            ParsedDocument parsedDoc = parserRegistry.parse(content, mimeType, fileName);

            if (parsedDoc == null || parsedDoc.getFullText() == null) {
                logger.warn("  └─ Parser returned null text for: {}", fileName);
                return "";
            }

            String text = parsedDoc.getFullText();
            logger.info("  └─ Successfully extracted {} characters using parser", text.length());

            return text;

        } catch (ParseException e) {
            logger.error("  └─ Parser failed for {}: {}", fileName, e.getMessage());
            logger.debug("  └─ Full stack trace:", e);
            throw new Exception("Text extraction failed: " + e.getMessage(), e);
        } catch (Exception e) {
            logger.error("  └─ Unexpected error extracting text from {}: {}", fileName, e.getMessage());
            throw e;
        }
    }

    /**
     * Legacy method - kept for backward compatibility if needed.
     * Extract text from document bytes using Apache Tika directly.
     *
     * @deprecated Use extractTextWithParser() instead for better format support
     */
    @Deprecated
    private String extractText(byte[] content) throws Exception {
        try {
            return tika.parseToString(new ByteArrayInputStream(content));
        } catch (Exception e) {
            logger.error("Text extraction failed: {}", e.getMessage());
            throw e;
        }
    }

    /**
     * Cleanup timeout executor on bean destruction to prevent thread leaks
     */
    @jakarta.annotation.PreDestroy
    public void cleanup() {
        logger.info("Shutting down timeout executor...");
        timeoutExecutor.shutdown();
        try {
            if (!timeoutExecutor.awaitTermination(60, TimeUnit.SECONDS)) {
                logger.warn("Timeout executor did not terminate gracefully, forcing shutdown");
                timeoutExecutor.shutdownNow();
            }
        } catch (InterruptedException e) {
            logger.error("Interrupted while waiting for timeout executor shutdown");
            timeoutExecutor.shutdownNow();
            Thread.currentThread().interrupt();
        }
    }
}
