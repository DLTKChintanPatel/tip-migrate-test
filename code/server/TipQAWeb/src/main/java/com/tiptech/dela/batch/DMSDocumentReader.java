package com.tiptech.dela.batch;

import com.tiptech.dela.batch.DmsDocument;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.item.database.AbstractPagingItemReader;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Reads DMS documents from database with pagination and resume support
 *
 * Queries DM_DOCUMENT table and retrieves document metadata for processing.
 * Supports resuming from checkpoint via lastProcessedDmsn.
 *
 * Features:
 * - Task 2536144: Original batch job - reads all released documents with pagination
 * - Task 2568750: Retry mode - reads only specific DMSNs from retry list
 *
 * Retry Mode:
 * When job parameters contain mode="RETRY" and retryDmsnList="123456,789012,...",
 * the reader switches to retry mode and only fetches those specific DMSNs from
 * DM_DOCUMENT table (SQL Server source).
 *
 * IMPORTANT: @StepScope ensures a new reader instance is created for each
 * job execution, preventing state pollution from previous runs. This also enables
 * late binding of job parameters (mode, retryDmsnList).
 *
 * @author Ragini Khandelwal
 * @version 2.0.0
 */
@Component
@StepScope
public class DMSDocumentReader extends AbstractPagingItemReader<DmsDocument> {

    private static final Logger logger = LogManager.getLogger(DMSDocumentReader.class);

    @Autowired
    @Qualifier("dataSource")
    private DataSource dataSource;

    @Autowired
    private CheckpointManager checkpointManager;

    private JdbcTemplate jdbcTemplate;

    @Value("${dms.sync.page.size:10}")
    private int pageSize;

    @Value("${dms.sync.max.file.size.bytes:52428800}")
    private long maxFileSizeBytes;

    // Task 2568750: Retry mechanism support - inject job parameters
    @Value("#{jobParameters['mode'] ?: ''}")
    private String jobMode;

    @Value("#{jobParameters['retryDmsnList'] ?: ''}")
    private String retryDmsnList;

    private boolean retryMode = false;
    // Store (DMSN, BUSINESS_UNIT) pairs as String arrays: [dmsn, businessUnit]
    private List<String[]> retryDmsnBuPairs;

    public DMSDocumentReader() {
        setName("dmsDocumentReader");
    }

    @Override
    public void afterPropertiesSet() throws Exception {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("DEBUG: DMSDocumentReader.afterPropertiesSet() CALLED");
        logger.info("DEBUG: Reader instance hash: {}", this.hashCode());
        logger.info("═══════════════════════════════════════════════════════════════");

        this.jdbcTemplate = new JdbcTemplate(dataSource);

        // CRITICAL FIX: Add query timeout to prevent indefinite hangs
        // Timeout set to 60 seconds - if query takes longer, it will abort
        this.jdbcTemplate.setQueryTimeout(60);
        logger.info("JDBC query timeout set to 60 seconds");

        setPageSize(pageSize);
        super.afterPropertiesSet();

        long resumeDmsn = checkpointManager.getLastProcessedDmsn();

        // Task 2568750: Detect retry mode and parse DMSN:BU pair list
        if ("RETRY".equalsIgnoreCase(jobMode) && retryDmsnList != null && !retryDmsnList.isEmpty()) {
            retryMode = true;
            retryDmsnBuPairs = new ArrayList<>();

            // Parse comma-separated DMSN:BU pair list
            // Format: "DMSN1:BU1,DMSN2:BU2,DMSN3:BU3,..."
            String[] pairTokens = retryDmsnList.split(",");
            for (String token : pairTokens) {
                try {
                    String[] parts = token.trim().split(":");
                    if (parts.length == 2) {
                        String dmsn = parts[0].trim();
                        String businessUnit = parts[1].trim();

                        // Validate DMSN is a valid number
                        Long.parseLong(dmsn);  // Will throw NumberFormatException if invalid

                        retryDmsnBuPairs.add(new String[]{dmsn, businessUnit});
                    } else {
                        logger.warn("Invalid DMSN:BU pair format (expected DMSN:BU): {}", token);
                    }
                } catch (NumberFormatException e) {
                    logger.warn("Invalid DMSN (not a number) in pair: {}", token);
                } catch (Exception e) {
                    logger.warn("Failed to parse DMSN:BU pair: {}", token, e);
                }
            }

            logger.info("✓ RETRY MODE ENABLED");
            logger.info("  Retry documents: {} (DMSN, BUSINESS_UNIT) pairs", retryDmsnBuPairs.size());
            logger.info("  DMSN:BU pairs: {}", retryDmsnList);
        }

        logger.info("DMSDocumentReader initialized");
        logger.info("  Page size: {}", pageSize);
        logger.info("  Max file size: {} MB", maxFileSizeBytes / 1048576);
        logger.info("  Resume from DMSN: {}", resumeDmsn);
        logger.info("  Retry mode: {}", retryMode);
        logger.info("DEBUG: Initial page index: {}", getPage());
    }

    @Override
    protected void doReadPage() {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("DEBUG: doReadPage() CALLED");
        logger.info("DEBUG: Reader instance hash: {}", this.hashCode());
        logger.info("DEBUG: Current page: {}", getPage());
        logger.info("DEBUG: Page size: {}", getPageSize());
        logger.info("DEBUG: Retry mode: {}", retryMode);
        logger.info("═══════════════════════════════════════════════════════════════");

        if (results == null) {
            results = new CopyOnWriteArrayList<>();
            logger.info("DEBUG: Results list was null, created new CopyOnWriteArrayList");
        } else {
            logger.info("DEBUG: Clearing results list (previous size: {})", results.size());
            results.clear();
        }

        List<DmsDocument> documents;

        if (retryMode && retryDmsnBuPairs != null && !retryDmsnBuPairs.isEmpty()) {
            // RETRY MODE: Fetch only specific (DMSN, BUSINESS_UNIT) pairs from retry list
            documents = readRetryDocuments();
        } else {
            // NORMAL MODE: Fetch all released documents with pagination
            documents = readNormalDocuments();
        }

        results.addAll(documents);
        logger.info("DEBUG: Results list now contains {} items", results.size());
        logger.info("READER: Retrieved {} documents", documents.size());
        logger.info("═══════════════════════════════════════════════════════════════");
    }

    /**
     * Normal mode: Read all released documents with pagination
     * Task 2536144: Original batch job behavior
     * Task 2591407: Added checkpoint-based filtering for true resumption
     * Task 2588926: Fixed double-skipping issue (removed OFFSET when using checkpoint)
     */
    private List<DmsDocument> readNormalDocuments() {
        long lastProcessedDmsn = checkpointManager.getLastProcessedDmsn();

        logger.info("READER (NORMAL): Fetching page {} (checkpoint at DMSN {})",
            getPage(), lastProcessedDmsn);

        // Task 2588926: Remove OFFSET when using checkpoint filtering
        // The checkpoint (WHERE DMSN > ?) already skips processed documents
        // Using OFFSET causes double-skipping and misses documents entirely
        // Use TOP instead of FETCH NEXT (SQL Server doesn't allow FETCH without OFFSET)
        String sql = """
            SELECT TOP (?)
                d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,
                d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,
                d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,
                d.DATE_MODIFIED, d.DATE_RELEASED,
                r.DOCUMENT_STORED_AS
            FROM DM_DOCUMENT d
            LEFT JOIN DM_RELEASED r ON d.DMSN = r.DMSN
                AND d.BUSINESS_UNIT = r.BUSINESS_UNIT
                AND d.DMRSN = r.DMRSN
            WHERE d.DM_STATUS IN ('REL')
                AND d.FILENAME IS NOT NULL
                AND d.DMSN > ?
            ORDER BY d.DMSN ASC
        """;

        logger.info("DEBUG: Executing NORMAL mode SQL query");
        logger.info("  - checkpoint (lastProcessedDmsn): {}", lastProcessedDmsn);
        logger.info("  - pageSize: {}", getPageSize());

        long queryStartTime = System.currentTimeMillis();
        List<DmsDocument> documents = jdbcTemplate.query(
            sql,
            new DmsDocumentRowMapper(),
            getPageSize(),
            lastProcessedDmsn
        );

        long queryDurationMs = System.currentTimeMillis() - queryStartTime;
        logger.info("DEBUG: Query completed in {} ms, returned {} documents",
            queryDurationMs, documents.size());

        return documents;
    }

    /**
     * Retry mode: Read only specific (DMSN, BUSINESS_UNIT) pairs from retry list
     * Task 2568750: Selective retry of failed documents
     *
     * FIXED: Now correctly filters by both DMSN AND BUSINESS_UNIT to retry
     * the exact document combinations that failed, not all BUs with the same DMSN.
     */
    private List<DmsDocument> readRetryDocuments() {
        int pageOffset = getPage() * getPageSize();
        int pageEnd = Math.min(pageOffset + getPageSize(), retryDmsnBuPairs.size());

        // Check if we've read all retry documents
        if (pageOffset >= retryDmsnBuPairs.size()) {
            logger.info("READER (RETRY): All retry documents have been read");
            return new ArrayList<>();
        }

        // Get (DMSN, BU) pairs for this page
        List<String[]> pagePairs = retryDmsnBuPairs.subList(pageOffset, pageEnd);

        logger.info("READER (RETRY): Fetching page {} ({} documents from offset {})",
            getPage(), pagePairs.size(), pageOffset);
        logger.info("  Retry (DMSN, BU) pairs for this page: {}",
            pagePairs.stream()
                .map(p -> p[0] + ":" + p[1])
                .collect(java.util.stream.Collectors.joining(", ")));

        // Build WHERE clause with (DMSN, BUSINESS_UNIT) pair conditions
        // Format: WHERE (d.DMSN = ? AND d.BUSINESS_UNIT = ?) OR (d.DMSN = ? AND d.BUSINESS_UNIT = ?) ...
        StringBuilder whereClause = new StringBuilder("(");
        for (int i = 0; i < pagePairs.size(); i++) {
            if (i > 0) whereClause.append(" OR ");
            whereClause.append("(d.DMSN = ? AND d.BUSINESS_UNIT = ?)");
        }
        whereClause.append(")");

        String sql = """
            SELECT
                d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,
                d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,
                d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,
                d.DATE_MODIFIED, d.DATE_RELEASED,
                r.DOCUMENT_STORED_AS
            FROM DM_DOCUMENT d
            LEFT JOIN DM_RELEASED r ON d.DMSN = r.DMSN
                AND d.BUSINESS_UNIT = r.BUSINESS_UNIT
                AND d.DMRSN = r.DMRSN
            WHERE d.DM_STATUS IN ('REL')
                AND d.FILENAME IS NOT NULL
                AND """ + whereClause + """
            ORDER BY d.DMSN ASC, d.BUSINESS_UNIT ASC
        """;

        logger.info("DEBUG: Executing RETRY mode SQL query");
        logger.info("  - WHERE clause: {}", whereClause);
        logger.info("  - Pair count: {}", pagePairs.size());

        // Build parameter array: [dmsn1, bu1, dmsn2, bu2, dmsn3, bu3, ...]
        List<Object> params = new ArrayList<>();
        for (String[] pair : pagePairs) {
            params.add(Long.parseLong(pair[0]));  // DMSN as Long
            params.add(pair[1]);                   // BUSINESS_UNIT as String
        }

        long queryStartTime = System.currentTimeMillis();
        List<DmsDocument> documents = jdbcTemplate.query(
            sql,
            new DmsDocumentRowMapper(),
            params.toArray()
        );

        long queryDurationMs = System.currentTimeMillis() - queryStartTime;
        logger.info("DEBUG: Retry query completed in {} ms, returned {} documents",
            queryDurationMs, documents.size());

        if (!documents.isEmpty()) {
            logger.info("DEBUG: First retry document - DMSN: {}, BU: {}, File: {}",
                documents.get(0).getDmsn(),
                documents.get(0).getBusinessUnit(),
                documents.get(0).getFilename());
        }

        return documents;
    }

    protected void doJumpToPage(int itemIndex) {
        // Not needed for sequential processing
    }

    /**
     * Row mapper for DMS documents
     */
    private static class DmsDocumentRowMapper implements RowMapper<DmsDocument> {
        @Override
        public DmsDocument mapRow(ResultSet rs, int rowNum) throws SQLException {
            DmsDocument doc = new DmsDocument();
            doc.setDmsn(rs.getLong("DMSN"));
            doc.setBusinessUnit(rs.getString("BUSINESS_UNIT"));
            doc.setDocRev(rs.getString("DOC_REV"));
            doc.setFilename(rs.getString("FILENAME"));
            doc.setDocPath(rs.getString("DOC_PATH"));
            doc.setDocTitle(rs.getString("DOC_TITLE"));
            doc.setDmStatus(rs.getString("DM_STATUS"));
            doc.setDeptNumber(rs.getString("DEPT_NUMBER"));
            doc.setDmCategory(rs.getString("DM_CATEGORY"));
            doc.setDmTypeCode(rs.getString("DM_TYPE_CODE"));
            doc.setDocAuthor(rs.getString("DOC_AUTHOR"));
            doc.setOwner(rs.getString("OWNER"));
            doc.setDateModified(rs.getTimestamp("DATE_MODIFIED"));
            doc.setDateReleased(rs.getTimestamp("DATE_RELEASED"));
            doc.setDocumentStoredAs(rs.getString("DOCUMENT_STORED_AS"));
            doc.setFileSizeBytes(0L); // File size not available in DM_RELEASED table
            return doc;
        }
    }
}
