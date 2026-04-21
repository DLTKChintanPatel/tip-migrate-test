package com.tiptech.dela.batch;

import com.tiptech.dela.repository.DelaSQLiteRepository;
import com.tiptech.dela.repository.DelaSkippedDocumentRepository;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.core.StepContribution;
import org.springframework.batch.core.scope.context.ChunkContext;
import org.springframework.batch.core.step.tasklet.Tasklet;
import org.springframework.batch.repeat.RepeatStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.context.annotation.Lazy;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.util.ArrayList;
import java.util.Collections;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;

/**
 * ObsoleteCleanupTasklet — Pre-processing purge step for the DMS Vector Sync batch job.
 *
 * Problem:
 *   When a document is marked OBSOLETE (DM_STATUS = 'OBS' or 'VD') in TIP's DM_DOCUMENT
 *   table, its data persists in the Dela SQLite database with dm_status = 'R'. This causes
 *   obsolete documents to remain searchable in Dela AI, leading to user-visible inconsistencies.
 *
 * Solution:
 *   Before every sync run this tasklet:
 *   1. Reads all REL-indexed documents from dela_documents (dm_status = 'R').
 *   2. Also reads all PENDING entries from dela_skipped_documents (failed indexing).
 *   3. Batch-queries TIP DB to get the current DM_STATUS for all (DMSN, BU) pairs.
 *   4. Deletes from dela any pair that is now OBS, VD, or no longer in TIP DB.
 *      - dela_skipped_documents: always deleted (both indexed and skipped-only pairs)
 *      - dela_documents, dela_document_chunks, dela_documents_fts: deleted only for
 *        pairs that were actually indexed (i.e. present in dela_documents).
 *
 * Note on HNSW vector tables:
 *   Entries in dela_embeddings_* tables are left as orphans intentionally.
 *   Because dela_document_chunks is deleted, the chunk-lookup chain is broken and
 *   orphaned vector entries cannot surface to users. Deleting from HNSW requires
 *   Python bridge changes that are out of scope for this minimal fix.
 *
 * Idempotent: Running multiple times is safe — already-deleted documents are no-ops.
 * Non-breaking: Runs before dmsVectorSyncStep; that step is unaffected.
 *
 * @author Ragini Khandelwal
 */
@Component
@Lazy
public class ObsoleteCleanupTasklet implements Tasklet {

    private static final Logger logger = LogManager.getLogger(ObsoleteCleanupTasklet.class);

    @Autowired
    private DelaSQLiteRepository sqliteRepository;

    @Autowired
    private DelaSkippedDocumentRepository skippedDocRepository;

    // TIP SQL Server data source
    @Autowired
    @Qualifier("dataSource")
    private DataSource tipDataSource;

    @Value("${dms.cleanup.enabled:true}")
    private boolean cleanupEnabled;

    @Value("${dms.cleanup.batch.size:200}")
    private int batchSize;

    // Lazy-initialised to avoid startup dependency on TIP DB availability
    private JdbcTemplate tipJdbcTemplate;

    // -------------------------------------------------------------------------

    @Override
    public RepeatStatus execute(StepContribution contribution,
                                ChunkContext chunkContext) throws Exception {

        if (!cleanupEnabled) {
            logger.info("Obsolete cleanup step is DISABLED (dms.cleanup.enabled=false) — skipping.");
            return RepeatStatus.FINISHED;
        }

        if (tipJdbcTemplate == null) {
            tipJdbcTemplate = new JdbcTemplate(tipDataSource);
            tipJdbcTemplate.setQueryTimeout(120);
        }

        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  OBSOLETE DOCUMENT CLEANUP — START");
        logger.info("═══════════════════════════════════════════════════════════════");

        // ── Step 1: Read all REL docs currently indexed in dela ──────────────
        List<Map<String, String>> delaRelDocs = sqliteRepository.getIndexedRelDocuments();
        logger.info("REL documents in dela: {}", delaRelDocs.size());

        // Track which (DMSN, BU) pairs are in dela_documents — these need deleteDocumentForBu
        Set<String> indexedPairKeys = new LinkedHashSet<>();
        for (Map<String, String> doc : delaRelDocs) {
            indexedPairKeys.add(doc.get("dmsn") + "|" + doc.get("businessUnit"));
        }

        // ── Step 2: Also read PENDING skipped docs (failed indexing, OBS check needed) ──
        List<Map<String, Object>> pendingSkipped = skippedDocRepository.getPendingSkippedDocuments();
        logger.info("PENDING skipped documents in dela_skipped_documents: {}", pendingSkipped.size());

        // ── Step 3: Build merged dmsnToBuList from both sources ──────────────
        // A DMSN can appear under multiple business units; track all of them.
        Map<String, List<String>> dmsnToBuList = new LinkedHashMap<>();
        for (Map<String, String> doc : delaRelDocs) {
            dmsnToBuList
                .computeIfAbsent(doc.get("dmsn"), k -> new ArrayList<>())
                .add(doc.get("businessUnit"));
        }
        for (Map<String, Object> doc : pendingSkipped) {
            String dmsn = String.valueOf(doc.get("dmsn"));
            String bu   = String.valueOf(doc.get("businessUnit"));
            List<String> bus = dmsnToBuList.computeIfAbsent(dmsn, k -> new ArrayList<>());
            if (!bus.contains(bu)) {
                bus.add(bu);
            }
        }

        if (dmsnToBuList.isEmpty()) {
            logger.info("Nothing to purge — dela has no indexed or skipped documents.");
            return RepeatStatus.FINISHED;
        }

        List<String> allDmsns = new ArrayList<>(dmsnToBuList.keySet());
        logger.info("Unique DMSNs to cross-check against TIP DB: {}", allDmsns.size());

        // ── Step 4: Identify obsolete (DMSN, BU) pairs via batched TIP DB queries ──
        Map<String, Set<String>> obsoleteDmsnBus = identifyObsolete(dmsnToBuList);
        int totalObsolete = obsoleteDmsnBus.values().stream().mapToInt(Set::size).sum();
        logger.info("Obsolete (DMSN, BU) pairs identified for purge: {}", totalObsolete);

        // ── Step 5: Purge obsolete (DMSN, BU) pairs from dela ────────────────
        int purged = 0;
        int errors = 0;

        for (Map.Entry<String, Set<String>> entry : obsoleteDmsnBus.entrySet()) {
            String dmsn = entry.getKey();
            for (String bu : entry.getValue()) {
                try {
                    // Always remove skip-doc tracking record for this (DMSN, BU)
                    skippedDocRepository.deleteByDmsnAndBu(dmsn, bu);

                    // Only delete from dela_documents if the pair was actually indexed there
                    // (skipped-only docs never made it into dela_documents)
                    if (indexedPairKeys.contains(dmsn + "|" + bu)) {
                        sqliteRepository.deleteDocumentForBu(dmsn, bu);
                    }

                    logger.info("  ✓ Purged DMSN={} BU={}", dmsn, bu);
                    purged++;

                } catch (Exception e) {
                    logger.error("  ✗ Failed to purge DMSN={} BU={}: {}", dmsn, bu, e.getMessage());
                    errors++;
                    // Continue — one failure must not abort the entire cleanup.
                }
            }
        }

        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  OBSOLETE DOCUMENT CLEANUP — COMPLETE");
        logger.info("  Checked  : {} unique DMSNs", allDmsns.size());
        logger.info("  Obsolete : {} (DMSN, BU) pairs", totalObsolete);
        logger.info("  Purged   : {}", purged);
        logger.info("  Errors   : {}", errors);
        logger.info("═══════════════════════════════════════════════════════════════");

        return RepeatStatus.FINISHED;
    }

    // -------------------------------------------------------------------------
    // Private helpers
    // -------------------------------------------------------------------------

    /**
     * Batch-queries TIP DB to find which (DMSN, BU) pairs are now obsolete.
     *
     * Checks each (DMSN, BU) pair that exists in dela against TIP DB.
     * A pair is obsolete when its TIP DB DM_STATUS is OBS/VD, or it no longer exists in TIP DB.
     * Pairs where DM_STATUS is REL/WE/WA/WR are left untouched.
     *
     * If a TIP DB batch query fails, that batch is skipped conservatively —
     * we never delete a document we could not verify.
     *
     * @param dmsnToBuList Map of DMSN → list of BUs currently indexed in dela
     * @return Map of DMSN → set of obsolete BUs to purge
     */
    private Map<String, Set<String>> identifyObsolete(Map<String, List<String>> dmsnToBuList) {
        Map<String, Set<String>> obsolete = new LinkedHashMap<>();

        List<String> allDmsns = new ArrayList<>(dmsnToBuList.keySet());
        int totalBatches = (int) Math.ceil((double) allDmsns.size() / batchSize);

        for (int i = 0; i < allDmsns.size(); i += batchSize) {

            List<String> batch = allDmsns.subList(i, Math.min(i + batchSize, allDmsns.size()));
            int batchNum = (i / batchSize) + 1;

            // Convert string DMSNs to Long for TIP DB numeric column
            List<Long> dmsnLongs = new ArrayList<>(batch.size());
            for (String dmsn : batch) {
                try {
                    dmsnLongs.add(Long.parseLong(dmsn));
                } catch (NumberFormatException e) {
                    logger.warn("Non-numeric DMSN '{}' in dela — skipping", dmsn);
                }
            }

            if (dmsnLongs.isEmpty()) {
                continue;
            }

            String placeholders = String.join(",", Collections.nCopies(dmsnLongs.size(), "?"));
            String sql = "SELECT DMSN, BUSINESS_UNIT, DM_STATUS FROM DM_DOCUMENT WHERE DMSN IN (" + placeholders + ")";

            try {
                // Build: { dmsn → { bu → DM_STATUS } }
                Map<String, Map<String, String>> tipStatusesByDmsnBu = new HashMap<>();
                List<Map<String, Object>> rows = tipJdbcTemplate.queryForList(sql, dmsnLongs.toArray());
                for (Map<String, Object> row : rows) {
                    String dmsnKey = String.valueOf(row.get("DMSN"));
                    String bu      = String.valueOf(row.get("BUSINESS_UNIT")).trim();
                    String status  = String.valueOf(row.get("DM_STATUS")).trim().toUpperCase();
                    tipStatusesByDmsnBu.computeIfAbsent(dmsnKey, k -> new HashMap<>()).put(bu, status);
                }

                logger.debug("Batch {}/{}: queried {} DMSNs, TIP returned {} rows",
                    batchNum, totalBatches, batch.size(), rows.size());

                // Check each (DMSN, BU) pair from dela individually
                for (String dmsn : batch) {
                    List<String> delaBus = dmsnToBuList.getOrDefault(dmsn, Collections.emptyList());
                    Map<String, String> tipBuStatuses = tipStatusesByDmsnBu.getOrDefault(dmsn, Collections.emptyMap());

                    // True only when TIP DB returned zero rows for this DMSN — the document
                    // was physically deleted from DM_DOCUMENT and is safe to purge from dela.
                    // If TIP DB has the DMSN under ANY BU, the DMSN still exists; a null lookup
                    // below just means a BU-code mismatch (e.g. "PRD" vs "CP8"), not deletion.
                    boolean dmsnAbsentFromTip = tipBuStatuses.isEmpty();

                    for (String bu : delaBus) {
                        String currentStatus = tipBuStatuses.get(bu);
                        if (currentStatus == null) {
                            if (dmsnAbsentFromTip) {
                                // DMSN not in TIP DB under any BU — document physically deleted → purge
                                logger.debug("  DMSN={} BU={} — DMSN absent from TIP DB entirely, marking obsolete", dmsn, bu);
                                obsolete.computeIfAbsent(dmsn, k -> new LinkedHashSet<>()).add(bu);
                            } else {
                                // DMSN exists in TIP DB but not under this BU — likely a BU-code
                                // mismatch between the indexing environment and the current DB.
                                // Skip conservatively to avoid wiping valid indexed content.
                                logger.warn("  DMSN={} BU={} not matched in TIP DB (DMSN exists under BUs: {}) — skipping conservatively",
                                    dmsn, bu, tipBuStatuses.keySet());
                            }
                        } else if ("VD".equals(currentStatus)) {
                            // TC-0031: Voided documents must be purged from DELA index.
                            // Unlike OBS, VD docs are invalid/withdrawn — no user should ever see them.
                            // This is a safety net for VD docs that pre-date the voidDocument() hook.
                            logger.debug("  DMSN={} BU={} — status=VD in TIP DB, marking for purge", dmsn, bu);
                            obsolete.computeIfAbsent(dmsn, k -> new LinkedHashSet<>()).add(bu);
                        }
                        // OBS: intentionally kept per JMW-0005 — DelaPermissionFilterService Rule 3
                        // controls visibility based on DmType.alwViewObsDoc at query time.
                        // REL/WE/WA/WR → still active, leave in dela
                    }
                }

            } catch (Exception e) {
                // Do NOT delete documents we cannot verify — skip this batch.
                logger.error("TIP DB query failed for batch {}/{} — skipping batch to avoid data loss: {}",
                    batchNum, totalBatches, e.getMessage());
            }
        }

        return obsolete;
    }
}
