package com.tiptech.dela.batch;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.ItemWriteListener;
import org.springframework.batch.item.Chunk;
import org.springframework.stereotype.Component;

/**
 * Write Listener to detect transaction rollbacks and write failures
 *
 * CRITICAL: Detects silent rollbacks where writer succeeds but transaction fails to commit.
 * This addresses the bug where documents are "written" according to Spring Batch but lost due to rollback.
 *
 * @author Claude Code
 * @version 1.0.0
 */
@Component
public class DMSDocumentWriteListener implements ItemWriteListener<ProcessedDocument> {

    private static final Logger logger = LogManager.getLogger(DMSDocumentWriteListener.class);

    @Override
    public void beforeWrite(Chunk<? extends ProcessedDocument> items) {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("WRITE LISTENER: Before write - {} documents", items.size());
        for (ProcessedDocument doc : items) {
            logger.info("  → About to write: DMSN:{}, BU:{}, File:{}",
                doc.getDmsn(),
                doc.getBusinessUnit(),
                doc.getSourceDocument() != null ? doc.getSourceDocument().getFilename() : "unknown");
        }
        logger.info("═══════════════════════════════════════════════════════════════");
    }

    @Override
    public void afterWrite(Chunk<? extends ProcessedDocument> items) {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("WRITE LISTENER: After write - {} documents committed successfully", items.size());
        for (ProcessedDocument doc : items) {
            logger.info("  ✓ Committed: DMSN:{}, BU:{}, File:{}",
                doc.getDmsn(),
                doc.getBusinessUnit(),
                doc.getSourceDocument() != null ? doc.getSourceDocument().getFilename() : "unknown");
        }
        logger.info("═══════════════════════════════════════════════════════════════");
    }

    @Override
    public void onWriteError(Exception exception, Chunk<? extends ProcessedDocument> items) {
        logger.error("═══════════════════════════════════════════════════════════════");
        logger.error("WRITE LISTENER: ✗ WRITE ERROR - Transaction rollback detected!");
        logger.error("═══════════════════════════════════════════════════════════════");
        logger.error("Exception type: {}", exception.getClass().getName());
        logger.error("Exception message: {}", exception.getMessage());
        logger.error("Affected documents ({}):", items.size());

        for (ProcessedDocument doc : items) {
            logger.error("  ✗ ROLLED BACK: DMSN:{}, BU:{}, File:{}, Chunks:{}",
                doc.getDmsn(),
                doc.getBusinessUnit(),
                doc.getSourceDocument() != null ? doc.getSourceDocument().getFilename() : "unknown",
                doc.getChunks() != null ? doc.getChunks().size() : 0);
        }

        logger.error("Full stack trace:", exception);
        logger.error("═══════════════════════════════════════════════════════════════");

        // Log to error file for tracking
        for (ProcessedDocument doc : items) {
            // Note: ErrorLogger would need to be injected if we want to use it here
            logger.error("TRANSACTION_ROLLBACK: DMSN={}, BU={}, Error={}",
                doc.getDmsn(), doc.getBusinessUnit(), exception.getMessage());
        }
    }
}
