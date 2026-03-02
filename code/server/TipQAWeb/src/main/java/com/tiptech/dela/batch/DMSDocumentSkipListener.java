package com.tiptech.dela.batch;

import com.tiptech.dela.batch.DmsDocument;
import com.tiptech.dela.batch.ProcessedDocument;
import com.tiptech.dela.repository.DelaSkippedDocumentRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.SkipListener;
import org.springframework.batch.core.StepExecution;
import org.springframework.batch.core.annotation.BeforeStep;
import org.springframework.stereotype.Component;

/**
 * DMSDocumentSkipListener - Spring Batch Skip Listener for Document Processing
 *
 * Captures skip events during batch processing and records them in the skipped documents table.
 * This enables tracking of failed documents and retry functionality.
 *
 * Spring Batch calls this listener when:
 * - A document fails during reading (onSkipInRead)
 * - A document fails during processing (onSkipInProcess)
 * - A document fails during writing (onSkipInWrite)
 *
 * Task: 2568750 - Store skipped document metadata for retry mechanism
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
 */
@Component
public class DMSDocumentSkipListener implements SkipListener<DmsDocument, ProcessedDocument> {

    private static final Logger logger = LogManager.getLogger(DMSDocumentSkipListener.class);

    private final DelaSkippedDocumentRepository skippedDocRepository;
    private final ErrorLogger errorLogger;
    //private final CheckpointManager checkpointManager;

    private Long jobExecutionId;

    /**
     * Injected so that process-skipped documents can advance lastProcessedDmsn.
     * Without this, the reader's "DMSN > lastProcessedDmsn" query keeps returning
     * the same failing documents on every page because the checkpoint never moves past them.
     */
    @org.springframework.beans.factory.annotation.Autowired
    private CheckpointManager checkpointManager;

    /**
     * Constructor with dependency injection
     *
     * @param skippedDocRepository Repository for recording skipped documents
     * @param errorLogger Logger for flat file error logging (existing behavior)
     * @param checkpointManager Checkpoint manager to record processor skip failures
     */
    public DMSDocumentSkipListener(DelaSkippedDocumentRepository skippedDocRepository,
                                  ErrorLogger errorLogger,
                                  CheckpointManager checkpointManager) {
        this.skippedDocRepository = skippedDocRepository;
        this.errorLogger = errorLogger;
        this.checkpointManager = checkpointManager;
    }

    /**
     * Capture job execution ID before step starts
     * This ID is used to link skipped documents to specific batch job runs
     *
     * @param stepExecution Spring Batch step execution context
     */
    @BeforeStep
    public void beforeStep(StepExecution stepExecution) {
        this.jobExecutionId = stepExecution.getJobExecutionId();
        logger.info("SkipListener initialized for job execution ID: {}", jobExecutionId);
    }

    /**
     * Called when a document skip occurs during READ phase
     * This happens when the reader throws an exception (e.g., database connection failure)
     *
     * Note: We don't have document details yet since read failed
     *
     * @param t Exception that caused the skip
     */
    @Override
    public void onSkipInRead(Throwable t) {
        logger.warn("Document skipped during READ phase: {}", t.getMessage());
        logger.debug("READ skip stack trace:", t);

        // We can't record specific document since read failed before getting DMSN
        // This is typically a system-level error (DB connection, query timeout, etc.)
    }

    /**
     * Called when a document skip occurs during PROCESS phase
     * This is the MOST COMMON skip scenario
     *
     * Happens when:
     * - Text extraction fails (Apache Tika error)
     * - Embedding generation fails (API timeout/error)
     * - Processing timeout exceeded (300 seconds)
     * - Chunking fails
     *
     * CRITICAL: This listener MUST capture ALL processor exceptions to prevent silent dropouts
     *
     * @param doc The document that failed processing
     * @param t Exception that caused the skip
     */
    @Override
    public void onSkipInProcess(DmsDocument doc, Throwable t) {
        String errorType = determineErrorType(t);
        String errorMessage = t.getMessage() != null ? t.getMessage() : t.getClass().getSimpleName();

        // ENHANCED LOGGING: Include thread info for multi-threading debugging
        logger.warn("═══════════════════════════════════════════════════════════════");
        logger.warn("SKIP LISTENER: Document skipped during PROCESS phase");
        logger.warn("  DMSN: {}", doc.getDmsn());
        logger.warn("  BusinessUnit: {}", doc.getBusinessUnit());
        logger.warn("  Filename: {}", doc.getFilename());
        logger.warn("  ErrorType: {}", errorType);
        logger.warn("  ErrorMessage: {}", errorMessage);
        logger.warn("  Exception Class: {}", t.getClass().getName());
        logger.warn("  Thread: {}", Thread.currentThread().getName());
        logger.warn("═══════════════════════════════════════════════════════════════");

        // Log full stack trace for debugging
        logger.debug("Skip exception stack trace:", t);

        // Log to flat file (existing behavior - maintains backwards compatibility)
        errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), errorType, errorMessage);

        // Update checkpoint failureCount so processor skips are visible in metrics
        // Previously only write failures were counted — processor skips were invisible
        checkpointManager.updateProgress(doc.getDmsn(), doc.getBusinessUnit(), "FAILED", 0);

        // Record in skipped documents table (NEW - enables retry and UI display)
        try {
            skippedDocRepository.recordSkippedDocument(
                String.valueOf(doc.getDmsn()),
                doc.getBusinessUnit(),
                doc.getFilename(),
                doc.getDocTitle(),
                errorType,
                errorMessage,
                jobExecutionId
            );
            logger.info("✓ Skipped document recorded in DELA_SKIPPED_DOCUMENTS table");
        } catch (Exception e) {
            logger.error("✗ Failed to record skipped document in database: {}", e.getMessage());
        }

        // Advance the checkpoint past this DMSN so the reader does not re-query it.
        //
        // Root cause of the infinite-loop bug:
        //   DMSDocumentReader.readNormalDocuments() uses "DMSN > lastProcessedDmsn".
        //   lastProcessedDmsn is only written by DMSDocumentWriter.write(), which is
        //   never reached for process-skipped items.  The checkpoint therefore stays
        //   below the failing DMSNs and the reader returns the same 6 documents on
        //   every page, causing an infinite skip → re-read → skip cycle.
        //
        // Fix: call updateProgress() here (status="FAILED", chunks=0) AFTER
        //   recordSkippedDocument() so that retry_count increment logic runs first
        //   and the skipped document is already persisted before checkpoint moves.
        //
        // CheckpointManager.updateProgress() is now forward-only (high-water mark),
        //   so writer calls for earlier-DMSN items in the same chunk cannot regress
        //   the checkpoint backward after this skip listener advances it.
        try {
            checkpointManager.updateProgress(
                doc.getDmsn(), doc.getBusinessUnit(), "FAILED", 0);
            logger.info("✓ Checkpoint advanced past skipped DMSN:{} (BU:{}) — re-read loop prevented",
                doc.getDmsn(), doc.getBusinessUnit());
        } catch (Exception ex) {
            logger.error("✗ Failed to advance checkpoint for skipped DMSN:{}: {}",
                doc.getDmsn(), ex.getMessage());
        }
    }

    /**
     * Called when a document skip occurs during WRITE phase
     * Happens when SQLite write operation fails
     *
     * Note: Document was successfully processed but failed to save
     * These are high-priority retries since processing is already complete
     *
     * @param doc The processed document that failed to write
     * @param t Exception that caused the skip
     */
    @Override
    public void onSkipInWrite(ProcessedDocument doc, Throwable t) {
        String errorMessage = t.getMessage() != null ? t.getMessage() : t.getClass().getSimpleName();

        logger.warn("═══════════════════════════════════════════════════════════════");
        logger.warn("SKIP LISTENER: Document skipped during WRITE phase");
        logger.warn("  DMSN: {}", doc.getDmsn());
        logger.warn("  BusinessUnit: {}", doc.getBusinessUnit());
        logger.warn("  ErrorMessage: {}", errorMessage);
        logger.warn("═══════════════════════════════════════════════════════════════");

        // Record in skipped documents table
        skippedDocRepository.recordSkippedDocument(
            String.valueOf(doc.getDmsn()),
            doc.getBusinessUnit(),
            doc.getSourceDocument() != null ? doc.getSourceDocument().getFilename() : null,
            doc.getSourceDocument() != null ? doc.getSourceDocument().getDocTitle() : null,
            "WRITE_FAILED",
            errorMessage,
            jobExecutionId
        );

        // CRITICAL: Advance checkpoint past this DMSN to prevent infinite re-read loop.
        //
        // Root cause of the 24-hour infinite loop:
        //   After write retries are exhausted, Spring Batch calls onSkipInWrite and marks
        //   the item as skipped.  Without advancing the checkpoint here, the reader's
        //   "DMSN > lastProcessedDmsn" query keeps returning the same failing document on
        //   every subsequent page — re-embedding it (Bedrock cost) and retrying writes
        //   indefinitely.
        //
        // Mirrors the same fix already in onSkipInProcess so both skip paths advance
        // the checkpoint, giving the reader a consistent forward-only high-water mark.
        try {
            checkpointManager.updateProgress(
                doc.getDmsn(), doc.getBusinessUnit(), "FAILED", 0);
            logger.info("✓ Checkpoint advanced past write-skipped DMSN:{} (BU:{}) — re-read loop prevented",
                doc.getDmsn(), doc.getBusinessUnit());
        } catch (Exception ex) {
            logger.error("✗ Failed to advance checkpoint for write-skipped DMSN:{}: {}",
                doc.getDmsn(), ex.getMessage());
        }
    }

    /**
     * Determine error type from exception
     * Categorizes exceptions into standard error types for consistent tracking
     *
     * @param t Exception to analyze
     * @return Error type string (TIMEOUT, EXTRACTION_FAILED, EMBEDDING_FAILED, etc.)
     */
    private String determineErrorType(Throwable t) {
        String message = t.getMessage();
        String className = t.getClass().getSimpleName();

        if (message != null) {
            String lowerMessage = message.toLowerCase();

            // Check for timeout errors
            if (lowerMessage.contains("timeout") || lowerMessage.contains("timed out") ||
                className.contains("Timeout")) {
                return "TIMEOUT";
            }

            // Check for extraction errors (Apache Tika)
            if (lowerMessage.contains("extraction") || lowerMessage.contains("tika") ||
                lowerMessage.contains("parse") || lowerMessage.contains("unsupported")) {
                return "EXTRACTION_FAILED";
            }

            // Check for embedding errors (AI provider API)
            if (lowerMessage.contains("embedding") || lowerMessage.contains("api") ||
                lowerMessage.contains("vector")) {
                return "EMBEDDING_FAILED";
            }

            // Check for empty content
            if (lowerMessage.contains("empty") || lowerMessage.contains("no content") ||
                lowerMessage.contains("null content")) {
                return "EMPTY_CONTENT";
            }

            // Check for chunking errors
            if (lowerMessage.contains("chunk")) {
                return "CHUNKING_FAILED";
            }
        }

        // Default fallback
        return "PROCESSING_FAILED";
    }
}
