package com.tiptech.dela.batch;

import com.tiptech.dela.batch.DmsDocument;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.springframework.batch.item.database.AbstractPagingItemReader;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Qualifier;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.batch.core.configuration.annotation.StepScope;
import org.springframework.batch.core.StepExecution;
import org.springframework.batch.core.annotation.BeforeStep;
import org.springframework.stereotype.Component;

import javax.sql.DataSource;
import java.sql.ResultSet;
import java.sql.SQLException;
import java.text.ParseException;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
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

    @Autowired
    private GSetupDAO gSetupDAO;

    private JdbcTemplate jdbcTemplate;

    // Indexing configuration from G_SETUP
    private String indexingOption;  // "fromDate", "newOnly", or null (default: all documents)
    private Date indexStartDate;    // For "fromDate" option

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

        // Load indexing configuration from G_SETUP
        loadIndexingConfiguration();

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
        logger.info("  Indexing option: {}", indexingOption != null ? indexingOption : "All Documents (Option 1)");
        if ("fromDate".equalsIgnoreCase(indexingOption) && indexStartDate != null) {
            logger.info("  Index from date: {}", new SimpleDateFormat("MM/dd/yyyy").format(indexStartDate));
        }
        logger.info("DEBUG: Initial page index: {}", getPage());
    }

    /**
     * Load indexing configuration from G_SETUP table
     * Supports three indexing options:
     * - Option 1 (default/121): Index all historical & future documents
     * - Option 2 ("fromDate"): Index from specific date
     * - Option 3 ("newOnly"): Index only new/updated documents
     */
    private void loadIndexingConfiguration() {
        try {
            logger.info("Loading indexing configuration from G_SETUP...");

            // Query G_SETUP for configuration (MENU_HEADING = 'WEB')
            GSetup gSetup = gSetupDAO.getGSetup("WEB");

            if (gSetup == null) {
                logger.warn("G_SETUP record not found - defaulting to Option 1 (Index All Documents)");
                this.indexingOption = null;
                this.indexStartDate = null;
                return;
            }

            // Get INDEXING_OPTION column value
            String indexingOptionValue = gSetup.getIndexingOption();
            String indexStartDateStr = gSetup.getIndexStartDate();

            logger.info("G_SETUP Configuration:");
            logger.info("  GSETUP_SN: {}", gSetup.getGsetupSn());
            logger.info("  INDEXING_OPTION: {}", indexingOptionValue);
            logger.info("  INDEX_START_DATE: {}", indexStartDateStr);

            // CRITICAL FIX: Check INDEXING_OPTION column FIRST (not INDEX_START_DATE)
            // Priority: INDEXING_OPTION determines behavior, INDEX_START_DATE is only used for "fromDate" option

            if ("all".equals(indexingOptionValue) || indexingOptionValue == null) {
                // Option 1: Index All Historical & Future Documents (no date filtering)
                logger.info("Indexing Option 1: Index All Historical & Future Documents");
                this.indexingOption = null;  // null = no filtering, index ALL REL documents
                this.indexStartDate = null;

            } else if ("fromDate".equals(indexingOptionValue)) {
                // Option 2: Index From Date (filter by DATE_RELEASED >= INDEX_START_DATE)
                logger.info("Indexing Option 2: Index From Date");
                this.indexingOption = "fromDate";

                // Parse INDEX_START_DATE (required for this option)
                if (indexStartDateStr != null && !indexStartDateStr.trim().isEmpty()) {
                    try {
                        SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy");
                        sdf.setLenient(false);
                        this.indexStartDate = sdf.parse(indexStartDateStr);
                        logger.info("  Parsed start date: {}", this.indexStartDate);
                    } catch (ParseException e) {
                        logger.error("Failed to parse INDEX_START_DATE '{}': {}", indexStartDateStr, e.getMessage());
                        logger.warn("Falling back to Option 1 (Index All Documents)");
                        this.indexingOption = null;
                        this.indexStartDate = null;
                    }
                } else {
                    logger.warn("INDEX_START_DATE not provided for 'fromDate' option - falling back to Index All");
                    this.indexingOption = null;
                    this.indexStartDate = null;
                }

            } else if ("newOnly".equals(indexingOptionValue)) {
                // Option 3: Index Only New Documents (recent documents only)
                logger.info("Indexing Option 3: Index Only New Documents");
                this.indexingOption = "newOnly";
                try {
                    SimpleDateFormat sdf = new SimpleDateFormat("dd/MM/yyyy");
                    sdf.setLenient(false);
                    this.indexStartDate = sdf.parse(indexStartDateStr);
                    logger.info("  Parsed start date: {}", this.indexStartDate);
                } catch (ParseException e) {
                    logger.error("Failed to parse INDEX_START_DATE '{}': {}", indexStartDateStr, e.getMessage());
                    logger.warn("Falling back to Option 1 (Index All Documents)");
                    this.indexingOption = null;
                    this.indexStartDate = null;
                }
                // For newOnly, we'll use the last batch run timestamp from checkpoint

            } else {
                // Unknown INDEXING_OPTION value - default to Index All for safety
                logger.warn("Unknown INDEXING_OPTION value: '{}' - defaulting to Index All Documents", indexingOptionValue);
                this.indexingOption = null;
                this.indexStartDate = null;
            }

        } catch (Exception e) {
            logger.error("Error loading indexing configuration from G_SETUP: {}", e.getMessage(), e);
            logger.warn("Falling back to Option 1 (Index All Documents)");
            this.indexingOption = null;
            this.indexStartDate = null;
        }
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
        loadIndexingConfiguration();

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
     * Extended: Support for Index From Date (Option 2) and Index Only New Documents (Option 3)
     */
    private List<DmsDocument> readNormalDocuments() {
        long lastProcessedDmsn = checkpointManager.getLastProcessedDmsn();
        int pageOffset = getPage() * getPageSize();

        logger.info("READER (NORMAL): Fetching page {} (offset {}, checkpoint at DMSN {})",
            getPage(), pageOffset, lastProcessedDmsn);

        // Build WHERE clause based on indexing option
        StringBuilder whereClause = new StringBuilder();
        whereClause.append("WHERE d.DM_STATUS IN ('REL') AND d.FILENAME IS NOT NULL");

        List<Object> queryParams = new ArrayList<>();

        // Option 2: Index From Date - Filter by DATE_RELEASED >= INDEX_START_DATE
        if ("fromDate".equalsIgnoreCase(indexingOption) && indexStartDate != null) {
            whereClause.append(" AND d.DATE_RELEASED >= ?");
            queryParams.add(new java.sql.Timestamp(indexStartDate.getTime()));
            logger.info("Applying 'Index From Date' filter: DATE_RELEASED >= {}",
                new SimpleDateFormat("dd/MM/yyyy").format(indexStartDate));
        }
        // Option 3: Index Only New Documents - Filter by DATE_RELEASED >= INDEX_START_DATE
        // INDEX_START_DATE is auto-set to current date when this option is selected
        else if ("newOnly".equalsIgnoreCase(indexingOption) && indexStartDate != null) {
            whereClause.append(" AND d.DATE_RELEASED >= ?");
            queryParams.add(new java.sql.Timestamp(indexStartDate.getTime()));
            logger.info("Applying 'Index Only New Documents' filter: DATE_RELEASED >= {}",
                new SimpleDateFormat("dd/MM/yyyy").format(indexStartDate));
            logger.info("INDEX_START_DATE was auto-set to current date when 'newOnly' option was selected");
        }
        // Option 1 (default): No additional filtering - index all documents

        // ═══════════════════════════════════════════════════════════════
        // ⚠️ TESTING MODE: Limited to TOP 10 records for faster testing
        // REVERSION: To process all ~125 records, restore from DMSDocumentReader.java.bak
        //            Or remove "TOP 10", uncomment OFFSET/FETCH NEXT lines below
        // ═══════════════════════════════════════════════════════════════
        String sql = String.format("""
            SELECT TOP 10
                d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,
                d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,
                d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,
                d.DATE_MODIFIED, d.DATE_RELEASED,
                r.DOCUMENT_STORED_AS
            FROM DM_DOCUMENT d
            LEFT JOIN DM_RELEASED r ON d.DMSN = r.DMSN
                AND d.BUSINESS_UNIT = r.BUSINESS_UNIT
                AND d.DMRSN = r.DMRSN
            %s
            ORDER BY d.DMSN ASC
        """, whereClause.toString());
        // PAGINATION DISABLED FOR TESTING (uncomment for production):
        // OFFSET ? ROWS
        // FETCH NEXT ? ROWS ONLY
        // ═══════════════════════════════════════════════════════════════

        logger.info("DEBUG: Executing TESTING mode SQL query (TOP 10 records only)");
        logger.info("  - Testing limit: 10 records");
        logger.info("  - Original count: ~125 REL records");
        logger.info("  - WHERE clause: {}", whereClause);
        logger.info("  - Parameters: {}", queryParams);

        long queryStartTime = System.currentTimeMillis();
        List<DmsDocument> documents = jdbcTemplate.query(
            sql,
            new DmsDocumentRowMapper(),
            queryParams.toArray()
        );

        long queryDurationMs = System.currentTimeMillis() - queryStartTime;
        logger.info("DEBUG: Query completed in {} ms, returned {} documents",
            queryDurationMs, documents.size());

        // CRITICAL: Log all retrieved documents for dropout tracking
        if (!documents.isEmpty()) {
            logger.info("═══════════════════════════════════════════════════════════════");
            logger.info("READER: Retrieved {} documents in this page:", documents.size());
            for (int i = 0; i < documents.size(); i++) {
                DmsDocument d = documents.get(i);
                logger.info("  [{}] DMSN:{}, BU:{}, File:{}",
                    i + 1, d.getDmsn(), d.getBusinessUnit(), d.getFilename());
            }
            logger.info("═══════════════════════════════════════════════════════════════");
        }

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
            //doc.setRevisionDate(rs.getTimestamp("REVISION_DATE"));
            doc.setDocumentStoredAs(rs.getString("DOCUMENT_STORED_AS"));
            doc.setFileSizeBytes(0L); // File size not available in DM_RELEASED table
            return doc;
        }
    }
}
