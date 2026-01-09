package com.tiptech.dela.batch;

import com.tiptech.dela.repository.DelaSQLiteRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.item.Chunk;
import org.springframework.batch.item.ItemWriter;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Lazy;
import org.springframework.stereotype.Component;

import java.util.HashMap;
import java.util.Map;
import java.util.UUID;

/**
 * Writes processed documents to SQLite vector database
 *
 * Inserts embeddings via Python bridge, saves chunks, and updates metadata.
 * Updates checkpoint after each successful write.
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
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

    private int successCount = 0;
    private int failureCount = 0;

    @Override
    public void write(Chunk<? extends ProcessedDocument> items) throws Exception {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("DEBUG: WRITER.write() CALLED");
        logger.info("DEBUG: Writer instance hash: {}", this.hashCode());
        logger.info("DEBUG: Chunk size: {}", items.size());
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("WRITER: Writing batch of {} documents to vector DB", items.size());

        for (ProcessedDocument doc : items) {
            try {
                logger.info("  └─ Inserting DMSN:{} ({} chunks, {} embeddings)",
                    doc.getDmsn(), doc.getChunks().size(), doc.getEmbeddings().size());

                // 1. Insert embeddings and chunks
                for (int i = 0; i < doc.getChunks().size(); i++) {
                    // Insert embedding via Python bridge (bypasses Java/JNI crash)
                    long embeddingRowId = sqliteRepository.insertEmbedding(
                        doc.getEmbeddings().get(i)
                    );

                    logger.debug("    └─ INSERT: ✓ Embedding inserted successfully via Python (rowid={})",
                        embeddingRowId);

                    // Save chunk with embedding reference
                    String chunkId = UUID.randomUUID().toString();
                    sqliteRepository.saveDocumentChunk(
                        chunkId,
                        String.valueOf(doc.getDmsn()),
                        i,
                        doc.getChunks().get(i),
                        doc.getChunks().get(i).length(),
                        String.valueOf(embeddingRowId)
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

                successCount++;

            } catch (Exception e) {
                logger.error("  └─ ✗ Write failed for DMSN:{}: {}", doc.getDmsn(), e.getMessage());
                errorLogger.log(doc.getDmsn(), doc.getBusinessUnit(), "WRITE_FAILED", e.getMessage());

                checkpointManager.updateProgress(
                    doc.getDmsn(),
                    doc.getBusinessUnit(),
                    "FAILED",
                    0
                );

                failureCount++;
            }
        }

        logger.info("WRITER: ✓ Batch complete ({} success, {} failed)",
            items.size() - failureCount, failureCount);

        // Periodically log progress
        if ((successCount + failureCount) % 100 == 0) {
            logger.info("Progress: {} documents processed ({} success, {} failed)",
                successCount + failureCount, successCount, failureCount);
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
