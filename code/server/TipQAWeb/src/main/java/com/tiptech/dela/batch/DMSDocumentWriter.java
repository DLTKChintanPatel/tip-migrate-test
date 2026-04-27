package com.tiptech.dela.batch;

import com.tiptech.dela.repository.DelaSQLiteRepository;
import com.tiptech.dela.repository.DelaSkippedDocumentRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.StepExecution;
import org.springframework.batch.core.annotation.BeforeStep;
import org.springframework.batch.item.Chunk;
import org.springframework.batch.item.ItemWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Writes processed documents to SQLite vector database
 *
 * Inserts embeddings via Python bridge, saves chunks, and updates metadata.
 * Updates checkpoint after each successful write.
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * THREAD SAFETY:
 * - Uses AtomicInteger for thread-safe counters
 * - Uses ConcurrentHashMap.newKeySet() for thread-safe unique document tracking
 * - Spring Batch synchronizes write() calls automatically
 * - Only ONE thread writes to SQLite at a time (prevents lock contention)
 *
 * @author Ragini Khandelwal
 * @version 1.0.0 (Thread-safe)
 */
@Component
@Lazy
public class DMSDocumentWriter implements ItemWriter<ProcessedDocument> {

    private static final Logger logger = LogManager.getLogger(DMSDocumentWriter.class);

    @Autowired
    private DelaSQLiteRepository sqliteRepository;

    @Autowired
    private CheckpointManager checkpointManager;

    @Autowired
    private ErrorLogger errorLogger;

    @Autowired
    private DelaSkippedDocumentRepository skippedDocRepository;


    // Thread-safe counters (used by multiple threads in parallel processing)
    private final AtomicInteger successCount = new AtomicInteger(0);
    private final AtomicInteger failureCount = new AtomicInteger(0);

    // Track unique (DMSN, Business Unit) pairs processed in current execution
    // Thread-safe Set for concurrent access
    private Set<String> uniqueDocuments;

    // Base file count from previous executions (for restart resumption)
    // Task 2591407: fileCount should resume from last count on restart
    private int baseFileCount = 0;

    // Reference to current step execution for storing unique count
    private StepExecution stepExecution;

    /**
     * Initialize unique document tracking at the start of each step
     * Task 2591407: Resume fileCount from previous execution on restart
     */
    @BeforeStep
    public void beforeStep(StepExecution stepExecution) {
        this.stepExecution = stepExecution;
        this.uniqueDocuments = ConcurrentHashMap.newKeySet();
        this.successCount.set(0);
        this.failureCount.set(0);

        // Restore fileCount from previous execution on restart
        // This ensures fileCount is cumulative across job restarts
        this.baseFileCount = stepExecution.getExecutionContext().getInt("uniqueFileCount", 0);

        if (baseFileCount > 0) {
            logger.info("✓ Resuming fileCount from previous execution: {}", baseFileCount);
        }

        logger.info("Initialized unique document tracking for step execution: {}", stepExecution.getId());
    }

    @Override
    public void write(Chunk<? extends ProcessedDocument> items) throws Exception {
        logger.info("WRITER: Writing batch of {} documents to vector DB", items.size());

        // Track documents in this write batch for rollback detection
        StringBuilder batchDocuments = new StringBuilder();
        for (ProcessedDocument doc : items) {
            batchDocuments.append(String.format("DMSN:%d(BU:%s,File:%s) ",
                doc.getDmsn(), doc.getBusinessUnit(),
                doc.getSourceDocument() != null ? doc.getSourceDocument().getFilename() : "unknown"));
        }
        logger.info("WRITER: Batch contains: {}", batchDocuments);

        for (ProcessedDocument doc : items) {
            try {
                logger.info("  └─ Inserting DMSN:{} ({} chunks, {} embeddings)",
                    doc.getDmsn(), doc.getChunks().size(), doc.getEmbeddings().size());

                // 1. Batch insert all embeddings for this document in one Python call.
                // Fixes two concurrent-write bugs: .hnsw file corruption and rowid collision.
                // (Previously called insertEmbedding() once per chunk = 64 Python spawns per doc.)
                List<Long> embeddingRowIds = sqliteRepository.batchInsertEmbeddings(doc.getEmbeddings());
                if (embeddingRowIds.size() != doc.getChunks().size()) {
                    throw new RuntimeException("Batch embedding insert returned " + embeddingRowIds.size()
                        + " rowids, expected " + doc.getChunks().size());
                }

                logger.debug("    └─ INSERT: ✓ {} embeddings batch-inserted via Python", embeddingRowIds.size());

                // Delete stale chunks before inserting fresh ones (prevents unbounded growth on re-index)
                sqliteRepository.deleteChunksForDocument(String.valueOf(doc.getDmsn()), doc.getBusinessUnit());

                // Save chunks with embedding references
                for (int i = 0; i < doc.getChunks().size(); i++) {
                    String chunkId = UUID.randomUUID().toString();
                    sqliteRepository.saveDocumentChunk(
                        chunkId,
                        String.valueOf(doc.getDmsn()),
                        i,
                        doc.getChunks().get(i),
                        doc.getChunks().get(i).length(),
                        String.valueOf(embeddingRowIds.get(i)),
                        doc.getBusinessUnit()
                    );

                    logger.debug("    └─ Saved chunk {} (chunk_id: {})", i, chunkId);
                }

                // 2. Save document metadata
                Map<String, Object> metadata = buildMetadata(doc);
                sqliteRepository.saveDocumentMetadata(
                    String.valueOf(doc.getDmsn()),
                    metadata,
                    doc.getChunks().size()
                );

                logger.info("    └─ ✓ Saved document metadata: DMSN:{} ({} chunks)",
                    doc.getDmsn(), doc.getChunks().size());

                // 3. Update checkpoint
                checkpointManager.updateProgress(
                    doc.getDmsn(),
                    doc.getBusinessUnit(),
                    "SUCCESS",
                    doc.getChunks().size()
                );
                // 4. Mark retry success if this document was previously skipped (Task 2568750)
                try {
                    skippedDocRepository.markRetrySuccess(
                        String.valueOf(doc.getDmsn()),
                        doc.getBusinessUnit()
                    );
                } catch (Exception retryEx) {
                    // Don't fail the write if retry status update fails
                    logger.warn("Failed to update retry status for DMSN:{}: {}",
                        doc.getDmsn(), retryEx.getMessage());
                }

                // 5. Track unique document (DMSN:BusinessUnit) and update execution context
                String documentKey = doc.getDmsn() + ":" + doc.getBusinessUnit();
                uniqueDocuments.add(documentKey);

                // Store cumulative unique count in step execution context for status API
                // Task 2591407: fileCount = base count from previous executions + new documents in current execution
                if (stepExecution != null) {
                    int cumulativeFileCount = baseFileCount + uniqueDocuments.size();
                    stepExecution.getExecutionContext().putInt("uniqueFileCount", cumulativeFileCount);
                }

                successCount.incrementAndGet();  // Thread-safe increment

                logger.debug("Unique documents count (current execution): {}, cumulative fileCount: {}",
                    uniqueDocuments.size(), baseFileCount + uniqueDocuments.size());

            } catch (Exception e) {
                logger.error("  └─ ✗ Write failed for DMSN:{}: {}", doc.getDmsn(), e.getMessage(), e);
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "WRITE_FAILED", e.getMessage());

                checkpointManager.updateProgress(
                    doc.getDmsn(),
                    doc.getBusinessUnit(),
                    "FAILED",
                    0
                );

                // Record in dela_skipped_documents so the UI "Failed Documents" count is accurate.
                // The SkipListener's onSkipInWrite only fires when the writer THROWS — but this
                // catch block swallows the exception so Spring Batch never sees a write failure.
                // We must record the failure here directly.
                try {
                    skippedDocRepository.recordSkippedDocument(
                        String.valueOf(doc.getDmsn()),
                        doc.getBusinessUnit(),
                        doc.getSourceDocument() != null ? doc.getSourceDocument().getFilename() : null,
                        doc.getSourceDocument() != null ? doc.getSourceDocument().getDocTitle() : null,
                        "WRITE_FAILED",
                        e.getMessage() != null ? e.getMessage() : e.getClass().getSimpleName(),
                        stepExecution != null ? stepExecution.getJobExecutionId() : null
                    );
                } catch (Exception recordEx) {
                    logger.warn("Failed to record write failure in skipped documents for DMSN:{}: {}",
                        doc.getDmsn(), recordEx.getMessage());
                }

                failureCount.incrementAndGet();  // Thread-safe increment
            }
        }

        logger.info("WRITER: ✓ Batch complete ({} success, {} failed)",
            successCount.get(), failureCount.get());

        // Periodically log progress
        int totalProcessed = successCount.get() + failureCount.get();
        if (totalProcessed % 100 == 0) {
            logger.info("Progress: {} documents processed ({} success, {} failed)",
                totalProcessed, successCount.get(), failureCount.get());
        }
    }

    /**
     * Build metadata map from processed document
     */
    private Map<String, Object> buildMetadata(ProcessedDocument doc) {
        Map<String, Object> metadata = new HashMap<>();
        DmsDocument source = doc.getSourceDocument();

        metadata.put("businessUnit", source.getBusinessUnit());
        metadata.put("fileName", source.getFilename());
        metadata.put("documentTitle", source.getDocTitle());
        metadata.put("revisionNumber", source.getDocRev());
        metadata.put("dm_status", mapDmStatusToSingleChar(source.getDmStatus()));
        metadata.put("deptNumber", source.getDeptNumber());
        metadata.put("dmCategory", source.getDmCategory());
        metadata.put("dmTypeCode", source.getDmTypeCode());
        metadata.put("docAuthor", source.getDocAuthor());
        metadata.put("owner", source.getOwner());
        metadata.put("documentPath", source.getDocPath());
        metadata.put("fileType", getFileExtension(source.getFilename()));
        metadata.put("contentType", "text/plain");
        metadata.put("fileSizeBytes", source.getFileSizeBytes());
        // JMW-0001.05: project code for project number access control filtering at query time
        metadata.put("projectCode", source.getProject());
        // JMW-0002: comma-separated Part Numbers for export control filtering + vector searchability
        if (source.getPartNumbers() != null && !source.getPartNumbers().isEmpty()) {
            metadata.put("part_numbers", source.getPartNumbers());
        }
        // JMW-0005: superseded flag — DB stores 'T' (superseded) or 'F' (not superseded); null from DB treated as 'F'
        metadata.put("superseded", source.getSuperseded() != null ? source.getSuperseded() : "N");
        // JMW-0004: program code — only stored when non-null; absence means no program code on this doc
        if (source.getProgramCode() != null && !source.getProgramCode().isEmpty()) {
            metadata.put("program_code", source.getProgramCode());
        }

        return metadata;
    }

    /**
     * Extract file extension from filename
     */
    private String getFileExtension(String filename) {
        if (filename != null && filename.contains(".")) {
            return filename.substring(filename.lastIndexOf(".") + 1).toLowerCase();
        }
        return "unknown";
    }

    /**
     * Map DM_DOCUMENT.DM_STATUS to dela_documents constraint values.
     *
     * Constraint: dm_status IN ('R', 'A', 'D', 'V')
     *
     * Mapping based on TIP DM_DOCUMENT status codes:
     * - REL (Released) -> R
     * - WE, WA, WR (Work Entry/Approved/Review) -> A
     * - OBS (Obsolete) -> V
     * - VD (Void) -> V
     * - Others -> D
     */
    private String mapDmStatusToSingleChar(String dmStatus) {
        if (dmStatus == null || dmStatus.isEmpty()) {
            return "R";
        }

        switch (dmStatus.toUpperCase().trim()) {
            case "REL":
                return "R";
            case "WE":
            case "WA":
            case "WR":
                return "A";
            case "OBS":
            case "VD":
                return "V";
            default:
                return "D";
        }
    }
}
