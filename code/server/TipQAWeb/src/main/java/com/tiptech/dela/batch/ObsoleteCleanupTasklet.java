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
        Map<String, Set<String>> voidDmsnBus = new LinkedHashMap<>();   // VD  → purge from index
        Map<String, Set<String>> obsDmsnBus  = new LinkedHashMap<>();   // OBS → update dm_status to 'V'
        identifyObsoleteAndObs(dmsnToBuList, voidDmsnBus, obsDmsnBus);
        int totalVoid = voidDmsnBus.values().stream().mapToInt(Set::size).sum();
        int totalObs  = obsDmsnBus.values().stream().mapToInt(Set::size).sum();
        logger.info("Void (VD) (DMSN, BU) pairs identified for purge: {}", totalVoid);
        logger.info("OBS (DMSN, BU) pairs identified for dm_status update: {}", totalObs);

        // ── Step 5a: Purge VD (DMSN, BU) pairs from dela ────────────────────
        int purged = 0;
        int errors = 0;

        for (Map.Entry<String, Set<String>> entry : voidDmsnBus.entrySet()) {
            String dmsn = entry.getKey();
            for (String bu : entry.getValue()) {
                try {
                    skippedDocRepository.deleteByDmsnAndBu(dmsn, bu);

                    if (indexedPairKeys.contains(dmsn + "|" + bu)) {
                        sqliteRepository.deleteDocumentForBu(dmsn, bu);
                    }

                    logger.info("  ✓ Purged (VD) DMSN={} BU={}", dmsn, bu);
                    purged++;

                } catch (Exception e) {
                    logger.error("  ✗ Failed to purge DMSN={} BU={}: {}", dmsn, bu, e.getMessage());
                    errors++;
                }
            }
        }

        // ── Step 5b: Update dm_status to 'V' for OBS docs still in index ─────
        // OBS docs are intentionally kept in the index (JMW-0005) but their
        // SQLite dm_status must be 'V' so DelaPermissionFilterService can apply
        // alwViewObsDoc filtering at query time.
        int obsUpdated = 0;
        for (Map.Entry<String, Set<String>> entry : obsDmsnBus.entrySet()) {
            String dmsn = entry.getKey();
            for (String bu : entry.getValue()) {
                if (indexedPairKeys.contains(dmsn + "|" + bu)) {
                    try {
                        sqliteRepository.updateDmStatusForBu(dmsn, bu, "V");
                        logger.info("  ✓ Updated dm_status→V (OBS) DMSN={} BU={}", dmsn, bu);
                        obsUpdated++;
                    } catch (Exception e) {
                        logger.error("  ✗ Failed to update dm_status for DMSN={} BU={}: {}", dmsn, bu, e.getMessage());
                        errors++;
                    }
                }
            }
        }

        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("  OBSOLETE DOCUMENT CLEANUP — COMPLETE");
        logger.info("  Checked   : {} unique DMSNs", allDmsns.size());
        logger.info("  VD Purged : {}", purged);
        logger.info("  OBS→V     : {}", obsUpdated);
        logger.info("  Errors    : {}", errors);
        logger.info("═══════════════════════════════════════════════════════════════");

        return RepeatStatus.FINISHED;
    }

    // -------------------------------------------------------------------------
    // Private helpers
    // -------------------------------------------------------------------------

    /**
     * Batch-queries TIP DB to classify indexed (DMSN, BU) pairs into two output maps:
     *
     *   voidOut — pairs whose TIP DB DM_STATUS is VD (or absent entirely) → must be deleted from dela
     *   obsOut  — pairs whose TIP DB DM_STATUS is OBS → kept in dela index but dm_status updated to 'V'
     *             so DelaPermissionFilterService can apply alwViewObsDoc filtering at query time
     *
     * Pairs with REL/WE/WA/WR status are left completely untouched.
     * If a TIP DB batch query fails that batch is skipped conservatively.
     *
     * @param dmsnToBuList Map of DMSN → list of BUs currently indexed in dela
     * @param voidOut      Output: DMSN → BUs to purge (VD / absent)
     * @param obsOut       Output: DMSN → BUs to mark dm_status='V' (OBS)
     */
    private void identifyObsoleteAndObs(Map<String, List<String>> dmsnToBuList,
                                        Map<String, Set<String>> voidOut,
                                        Map<String, Set<String>> obsOut) {

        List<String> allDmsns = new ArrayList<>(dmsnToBuList.keySet());
        int totalBatches = (int) Math.ceil((double) allDmsns.size() / batchSize);

        for (int i = 0; i < allDmsns.size(); i += batchSize) {

            List<String> batch = allDmsns.subList(i, Math.min(i + batchSize, allDmsns.size()));
            int batchNum = (i / batchSize) + 1;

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

                for (String dmsn : batch) {
                    List<String> delaBus = dmsnToBuList.getOrDefault(dmsn, Collections.emptyList());
                    Map<String, String> tipBuStatuses = tipStatusesByDmsnBu.getOrDefault(dmsn, Collections.emptyMap());

                    boolean dmsnAbsentFromTip = tipBuStatuses.isEmpty();

                    for (String bu : delaBus) {
                        String currentStatus = tipBuStatuses.get(bu);
                        if (currentStatus == null) {
                            if (dmsnAbsentFromTip) {
                                logger.debug("  DMSN={} BU={} — absent from TIP DB, marking for purge", dmsn, bu);
                                voidOut.computeIfAbsent(dmsn, k -> new LinkedHashSet<>()).add(bu);
                            } else {
                                logger.warn("  DMSN={} BU={} not matched in TIP DB (exists under BUs: {}) — skipping conservatively",
                                    dmsn, bu, tipBuStatuses.keySet());
                            }
                        } else if ("VD".equals(currentStatus)) {
                            // VD: purge from dela entirely — invalid/withdrawn document
                            logger.debug("  DMSN={} BU={} — status=VD, marking for purge", dmsn, bu);
                            voidOut.computeIfAbsent(dmsn, k -> new LinkedHashSet<>()).add(bu);
                        } else if ("OBS".equals(currentStatus)) {
                            // OBS: keep in index per JMW-0005, but update dm_status to 'V' so the
                            // permission filter (DelaPermissionFilterService Rule 3) can apply
                            // alwViewObsDoc filtering at query time.
                            logger.debug("  DMSN={} BU={} — status=OBS, marking for dm_status update", dmsn, bu);
                            obsOut.computeIfAbsent(dmsn, k -> new LinkedHashSet<>()).add(bu);
                        }
                        // REL/WE/WA/WR → still active, leave untouched
                    }
                }

            } catch (Exception e) {
                logger.error("TIP DB query failed for batch {}/{} — skipping to avoid data loss: {}",
                    batchNum, totalBatches, e.getMessage());
            }
        }
    }
}
