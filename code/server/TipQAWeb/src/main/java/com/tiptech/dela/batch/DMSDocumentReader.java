package com.tiptech.dela.batch;

import com.tiptech.dela.batch.DmsDocument;
import com.tiptech.tipqadatamodel.dao.GSetupDAO;
import com.tiptech.tipqadatamodel.domain.GSetup;
import com.tiptech.tipqadatamodel.util.TipUtils;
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
import java.sql.Connection;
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
    private List<String> allowedExtensions = null; // null = no type filter (index all types)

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

    //new changes
    // Task 2588926: Reader-owned cursor — tracks the highest DMSN fetched so far.
    // Independent of checkpointManager (which is updated by async writer threads).
    // Prevents re-reading documents already dispatched to writer threads.
    private volatile long lastReadDmsn = 0;
    
    /** True when the TIP main datasource is Oracle; false for SQL Server (default). */
    private boolean isOracle = false;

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

        // Detect database type so we can generate appropriate SQL (SQL Server vs Oracle)
        try (Connection conn = dataSource.getConnection()) {
            String dbProduct = conn.getMetaData().getDatabaseProductName();
            this.isOracle = dbProduct != null && dbProduct.toLowerCase().contains("oracle");
            logger.info("Database product detected: {} (isOracle={})", dbProduct, isOracle);
        } catch (Exception e) {
            logger.warn("Could not detect database type, defaulting to SQL Server syntax: {}", e.getMessage());
            this.isOracle = false;
        }

        // CRITICAL FIX: Add query timeout to prevent indefinite hangs
        // Timeout set to 60 seconds - if query takes longer, it will abort
        this.jdbcTemplate.setQueryTimeout(60);
        logger.info("JDBC query timeout set to 60 seconds");

        setPageSize(pageSize);
        super.afterPropertiesSet();

        long resumeDmsn = checkpointManager.getLastProcessedDmsn();
        //new changes
        this.lastReadDmsn = resumeDmsn;  // Task 2588926: init reader cursor from checkpoint for resume/restart

        // Load indexing configuration from G_SETUP
        loadIndexingConfiguration();

        //new changes
        // Set totalDocuments in checkpoint for accurate status API reporting
        // Only in normal mode — retry mode has a fixed list, not a full scan
        if (!"RETRY".equalsIgnoreCase(jobMode)) {
            try {
                // Build the count SQL with the same filters that readNormalDocuments() will apply,
                // so the progress denominator matches what the reader will actually process.
                // CRITICAL: Must include the same INNER JOIN on DM_TYPE with INCLUDE_IN_DELA = 'Y'
                // that readNormalDocuments() uses — otherwise the denominator counts all REL docs
                // while the reader only processes those whose DM_TYPE is opted-in to DELA (JMW-0006).
                StringBuilder countSqlBuilder = new StringBuilder(
                    "SELECT COUNT(*) FROM DM_DOCUMENT d " +
                    "INNER JOIN DM_TYPE dt ON d.DM_TYPE_CODE = dt.DM_TYPE_CODE AND d.BUSINESS_UNIT = dt.BUSINESS_UNIT " +
                    "WHERE d.DM_STATUS IN ('REL','OBS') AND d.FILENAME IS NOT NULL AND dt.INCLUDE_IN_DELA = 'Y'");
                List<Object> countParams = new ArrayList<>();

                // Document type filter (populated by loadIndexingConfiguration above)
                if (allowedExtensions != null && !allowedExtensions.isEmpty()) {
                    countSqlBuilder.append(" AND (");
                    for (int i = 0; i < allowedExtensions.size(); i++) {
                        if (i > 0) countSqlBuilder.append(" OR ");
                        countSqlBuilder.append("LOWER(d.FILENAME) LIKE ?");
                        countParams.add(allowedExtensions.get(i));
                    }
                    countSqlBuilder.append(")");
                }

                // Date filter — must match the same DATE_RELEASED filter applied in readNormalDocuments()
                // Without this, "fromDate" and "newOnly" runs show an inflated denominator (all docs vs scoped docs)
                if (("fromDate".equalsIgnoreCase(indexingOption) || "newOnly".equalsIgnoreCase(indexingOption))
                        && indexStartDate != null) {
                    countSqlBuilder.append(" AND d.DATE_RELEASED >= ?");
                    countParams.add(new java.sql.Timestamp(indexStartDate.getTime()));
                }

                Long total = jdbcTemplate.queryForObject(
                    countSqlBuilder.toString(), Long.class, countParams.toArray());
                if (total != null) {
                    checkpointManager.setTotalDocuments(total);
                    logger.info("Total eligible documents (with type filter): {}", total);
                }
            } catch (Exception e) {
                logger.warn("Could not query total document count: {}", e.getMessage());
            }
        }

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
     *
     * Also loads DOCUMENT_TYPES to filter which file extensions are indexed.
     */
    private void loadIndexingConfiguration() {
        try {
            logger.info("Loading indexing configuration from G_SETUP...");

            // Query G_SETUP for configuration (MENU_HEADING = 'WEB')
            GSetup gSetup = gSetupDAO.getGSetup(TipUtils.TIPWEB_IDENTIFIER);

            if (gSetup == null) {
                logger.warn("G_SETUP record not found - defaulting to Option 1 (Index All Documents)");
                this.indexingOption = null;
                this.indexStartDate = null;
                this.allowedExtensions = null;
                return;
            }

            // Get INDEXING_OPTION column value
            String indexingOptionValue = gSetup.getIndexingOption();
            String indexStartDateStr = gSetup.getIndexStartDate();

            logger.info("G_SETUP Configuration:");
            logger.info("  GSETUP_SN: {}", gSetup.getGsetupSn());
            logger.info("  INDEXING_OPTION: {}", indexingOptionValue);
            logger.info("  INDEX_START_DATE: {}", indexStartDateStr);
            logger.info("  DOCUMENT_TYPES: {}", gSetup.getDocumentTypes());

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
                        SimpleDateFormat sdf = new SimpleDateFormat("MM/dd/yyyy");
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
                // Option 3: Index Only New Documents — always use start of today at job execution time.
                // The user expects documents moved to REL status today to be picked up automatically,
                // without managing dates manually. INDEX_START_DATE from G_SETUP is intentionally ignored
                // for this mode to prevent stale dates causing documents to be skipped.
                logger.info("Indexing Option 3: Index Only New Documents");
                this.indexingOption = "newOnly";
                java.util.Calendar cal = java.util.Calendar.getInstance();
                cal.set(java.util.Calendar.HOUR_OF_DAY, 0);
                cal.set(java.util.Calendar.MINUTE, 0);
                cal.set(java.util.Calendar.SECOND, 0);
                cal.set(java.util.Calendar.MILLISECOND, 0);
                this.indexStartDate = cal.getTime();
                logger.info("  newOnly mode: using today's date (start of day): {}",
                    new SimpleDateFormat("MM/dd/yyyy").format(this.indexStartDate));

            } else {
                // Unknown INDEXING_OPTION value - default to Index All for safety
                logger.warn("Unknown INDEXING_OPTION value: '{}' - defaulting to Index All Documents", indexingOptionValue);
                this.indexingOption = null;
                this.indexStartDate = null;
            }

            // Load document types filter (which file extensions to index)
            this.allowedExtensions = parseDocumentTypesToExtensions(gSetup.getDocumentTypes());
            if (this.allowedExtensions != null) {
                logger.info("  Document type filter ACTIVE: {} extensions → {}",
                    this.allowedExtensions.size(), this.allowedExtensions);
            } else {
                logger.info("  Document type filter: NONE (all file types will be indexed)");
            }

        } catch (Exception e) {
            logger.error("Error loading indexing configuration from G_SETUP: {}", e.getMessage(), e);
            logger.warn("Falling back to Option 1 (Index All Documents)");
            this.indexingOption = null;
            this.indexStartDate = null;
            this.allowedExtensions = null;
        }
    }

    /**
     * Parse the DOCUMENT_TYPES JSON array stored in G_SETUP and map each logical
     * type name to the corresponding lowercase file-extension LIKE patterns.
     *
     * The DB value is a JSON array such as: ["pdf","word","images"]
     * Each type maps to one or more LIKE patterns, e.g. "word" → ["%.doc","%.docx"].
     * The patterns are used as-is with LOWER(d.FILENAME) LIKE ?, so they must be
     * lowercase and start with "%" to match any prefix.
     *
     * @param documentTypesJson raw JSON string from G_SETUP.DOCUMENT_TYPES
     * @return list of LIKE patterns, or null if no filter should be applied
     */
    private List<String> parseDocumentTypesToExtensions(String documentTypesJson) {
        if (documentTypesJson == null || documentTypesJson.trim().isEmpty()) {
            return null; // no filter — index all file types
        }

        // Strip JSON array syntax: [ ] " ' and whitespace, then split on comma
        // Input example:  ["pdf","word","images"]
        // After strip:     pdf,word,images
        String cleaned = documentTypesJson.trim().replaceAll("[\\[\\]\"'\\s]", "");
        if (cleaned.isEmpty() || cleaned.equals("null")) {
            return null;
        }

        List<String> extensions = new ArrayList<>();
        for (String rawType : cleaned.split(",")) {
            String type = rawType.trim().toLowerCase();
            if (type.isEmpty()) continue;
            switch (type) {
                case "pdf":
                    extensions.add("%.pdf");
                    break;
                case "word":
                    extensions.add("%.doc");
                    extensions.add("%.docx");
                    extensions.add("%.odt");
                    extensions.add("%.rtf");
                    extensions.add("%.txt");
                    break;
                case "spreadsheets":
                case "excel": // backward-compat: old DB records stored as "excel"
                    extensions.add("%.xls");
                    extensions.add("%.xlsx");
                    extensions.add("%.ods");
                    extensions.add("%.csv");
                    break;
                case "presentations":
                case "powerpoint": // backward-compat: old DB records stored as "powerpoint"
                    extensions.add("%.ppt");
                    extensions.add("%.pptx");
                    extensions.add("%.odp");
                    break;
                case "images":
                    extensions.add("%.jpg");
                    extensions.add("%.jpeg");
                    extensions.add("%.png");
                    extensions.add("%.gif");
                    extensions.add("%.bmp");
                    extensions.add("%.tif");
                    extensions.add("%.tiff");
                    break;
                case "text": // backward-compat: old DB records stored as "text"
                    extensions.add("%.txt");
                    extensions.add("%.csv");
                    break;
                default:
                    logger.warn("Unknown document type '{}' in DOCUMENT_TYPES — skipping", type);
            }
        }

        return extensions.isEmpty() ? null : extensions;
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
     * Extended: Support for Index From Date (Option 2) and Index Only New Documents (Option 3)
     * Task 2591407: Added checkpoint-based filtering for true resumption
     * Task 2588926: Fixed double-skipping issue (removed OFFSET when using checkpoint)
     *
     * Indexing Options:
     * - "all" (or null): WHERE DM_STATUS = 'REL' (all released documents)
     * - "fromDate": WHERE DM_STATUS = 'REL' AND DATE_RELEASED >= indexStartDate
     * - "newOnly": WHERE DM_STATUS = 'REL' AND DATE_RELEASED >= indexStartDate
     */
    private List<DmsDocument> readNormalDocuments() {
        long lastProcessedDmsn = checkpointManager.getLastProcessedDmsn();

        logger.info("READER (NORMAL): Fetching page {} (lastReadDmsn at DMSN {})",
            getPage(), lastProcessedDmsn);

        // Build SQL query with indexing option filters.
        // SQL Server uses SELECT TOP (?), Oracle uses FETCH FIRST ? ROWS ONLY (12c+).
        // Parameter order differs: SQL Server=[pageSize, lastDmsn, ...filters],
        //                          Oracle=[lastDmsn, ...filters, pageSize]
        StringBuilder sqlBuilder = new StringBuilder();
        List<Object> params = new ArrayList<>();

        if (isOracle) {
            // Oracle 12c+ row-limiting clause (FETCH FIRST ... ROWS ONLY)
            sqlBuilder.append("""
                SELECT
                    d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,
                    d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,
                    d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,
                    d.DATE_MODIFIED, d.DATE_RELEASED, d.PROJECT,
                    r.DOCUMENT_STORED_AS,
                    r.DOC_SUPERSEDED, d.PROGRAM_CODE,
                    LISTAGG(pn.PART_NUMBER, ',') WITHIN GROUP (ORDER BY pn.PART_NUMBER) AS PART_NUMBERS
                FROM DM_DOCUMENT d
                LEFT JOIN (
                    SELECT DMSN, BUSINESS_UNIT, DMRSN,
                           MAX(DOCUMENT_STORED_AS) AS DOCUMENT_STORED_AS,
                           MAX(DOC_SUPERSEDED) AS DOC_SUPERSEDED
                    FROM DM_RELEASED
                    GROUP BY DMSN, BUSINESS_UNIT, DMRSN
                ) r ON d.DMSN = r.DMSN
                    AND d.BUSINESS_UNIT = r.BUSINESS_UNIT
                    AND d.DMRSN = r.DMRSN
                LEFT JOIN G_DM_ITEM_MASTER_REL pn ON d.DMSN = pn.DMSN AND d.BUSINESS_UNIT = pn.BUSINESS_UNIT
                INNER JOIN DM_TYPE dt ON d.DM_TYPE_CODE = dt.DM_TYPE_CODE AND d.BUSINESS_UNIT = dt.BUSINESS_UNIT
                WHERE d.DM_STATUS IN ('REL','OBS')
                    AND d.FILENAME IS NOT NULL
                    AND dt.INCLUDE_IN_DELA = 'Y'
                    AND d.DMSN > ?
            """);
            params.add(lastProcessedDmsn);
        } else {
            // SQL Server / default: SELECT TOP (n)
            // JMW-0002 DEF-4: Use STUFF+FOR XML PATH instead of STRING_AGG so this works on
            // SQL Server 2014/2016 as well as 2017+. Correlated subquery replaces the LEFT JOIN
            // + GROUP BY approach, so no GROUP BY is needed in the MSSQL path.
            sqlBuilder.append("""
                SELECT TOP (?)
                    d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,
                    d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,
                    d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,
                    d.DATE_MODIFIED, d.DATE_RELEASED, d.PROJECT,
                    r.DOCUMENT_STORED_AS,
                    r.DOC_SUPERSEDED, d.PROGRAM_CODE,
                    STUFF((SELECT ',' + pn.PART_NUMBER FROM G_DM_ITEM_MASTER_REL pn
                           WHERE pn.DMSN = d.DMSN AND pn.BUSINESS_UNIT = d.BUSINESS_UNIT
                           FOR XML PATH('')), 1, 1, '') AS PART_NUMBERS
                FROM DM_DOCUMENT d
                LEFT JOIN (
                    SELECT DMSN, BUSINESS_UNIT, DMRSN,
                           MAX(DOCUMENT_STORED_AS) AS DOCUMENT_STORED_AS,
                           MAX(DOC_SUPERSEDED) AS DOC_SUPERSEDED
                    FROM DM_RELEASED
                    GROUP BY DMSN, BUSINESS_UNIT, DMRSN
                ) r ON d.DMSN = r.DMSN
                    AND d.BUSINESS_UNIT = r.BUSINESS_UNIT
                    AND d.DMRSN = r.DMRSN
                INNER JOIN DM_TYPE dt ON d.DM_TYPE_CODE = dt.DM_TYPE_CODE AND d.BUSINESS_UNIT = dt.BUSINESS_UNIT
                WHERE d.DM_STATUS IN ('REL','OBS')
                    AND d.FILENAME IS NOT NULL
                    AND dt.INCLUDE_IN_DELA = 'Y'
                    AND d.DMSN > ?
            """);
            params.add(getPageSize());
            params.add(lastProcessedDmsn);
        }

        // Apply indexing option filters
        if ("fromDate".equalsIgnoreCase(indexingOption) && indexStartDate != null) {
            // Option 2: Index documents from specific date onwards
            sqlBuilder.append("    AND d.DATE_RELEASED >= ?\n");
            params.add(new java.sql.Timestamp(indexStartDate.getTime()));
            logger.info("  - Applying 'fromDate' filter: DATE_RELEASED >= {}",
                new SimpleDateFormat("MM/dd/yyyy").format(indexStartDate));
        } else if ("newOnly".equalsIgnoreCase(indexingOption) && indexStartDate != null) {
            // Option 3: Index only new documents (from date onwards)
            sqlBuilder.append("    AND d.DATE_RELEASED >= ?\n");
            params.add(new java.sql.Timestamp(indexStartDate.getTime()));
            logger.info("  - Applying 'newOnly' filter: DATE_RELEASED >= {}",
                new SimpleDateFormat("MM/dd/yyyy").format(indexStartDate));
        } else {
            // Option 1 (default): Index all released documents (no date filter)
            logger.info("  - Applying 'all' filter: All released documents (DM_STATUS = 'REL')");
        }

        // Apply document type filter if configured in G_SETUP.DOCUMENT_TYPES.
        //
        // Parameter ordering is safe for BOTH dialects:
        //   SQL Server: params = [pageSize(TOP), lastDmsn, (date?), (extensions...) ] — pageSize already added above
        //   Oracle:     params = [lastDmsn, (date?), (extensions...), pageSize(FETCH)] — pageSize added below
        //
        // LOWER(d.FILENAME) handles mixed-case extensions (.PDF, .Pdf, .pdf → all match %.pdf).
        // Pattern prefix '%' matches any path/filename prefix before the extension.
        if (allowedExtensions != null && !allowedExtensions.isEmpty()) {
            StringBuilder typeFilter = new StringBuilder("    AND (");
            for (int i = 0; i < allowedExtensions.size(); i++) {
                if (i > 0) typeFilter.append(" OR ");
                typeFilter.append("LOWER(d.FILENAME) LIKE ?");
                params.add(allowedExtensions.get(i));  // e.g. "%.pdf", "%.doc", "%.docx"
            }
            typeFilter.append(")\n");
            sqlBuilder.append(typeFilter);
            logger.info("  - Applying document type filter: {} extensions", allowedExtensions.size());
        } else {
            logger.info("  - No document type filter (all file types)");
        }

        // Oracle: GROUP BY required because LISTAGG is an aggregate over the LEFT JOIN.
        // SQL Server: no GROUP BY needed — STUFF uses a correlated subquery, not a join aggregate.
        if (isOracle) {
            sqlBuilder.append("    GROUP BY d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME, d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER, d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER, d.DATE_MODIFIED, d.DATE_RELEASED, d.PROJECT, r.DOCUMENT_STORED_AS, r.DOC_SUPERSEDED, d.PROGRAM_CODE\n");
        }
        sqlBuilder.append("    ORDER BY d.DMSN ASC\n");

        // Oracle: append FETCH FIRST clause AFTER ORDER BY, and add pageSize param last
        if (isOracle) {
            sqlBuilder.append("FETCH FIRST ? ROWS ONLY\n");
            params.add(getPageSize());
        }

        String sql = sqlBuilder.toString();

        logger.info("DEBUG: Executing NORMAL mode SQL query");
        logger.info("  - lastReadDmsn (reader cursor): {}", lastProcessedDmsn);
        logger.info("  - pageSize: {}", getPageSize());
        logger.info("  - indexingOption: {}", indexingOption != null ? indexingOption : "all");

        long queryStartTime = System.currentTimeMillis();
        List<DmsDocument> documents = jdbcTemplate.query(
            sql,
            new DmsDocumentRowMapper(),
            params.toArray()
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
            // Task 2588926: Advance reader cursor to max DMSN in this page.
            // This prevents re-reading documents already dispatched to async writer threads.
            long maxDmsn = documents.stream().mapToLong(DmsDocument::getDmsn).max().getAsLong();
            this.lastReadDmsn = maxDmsn;
            logger.info("READER: Advanced lastReadDmsn cursor to {}", this.lastReadDmsn);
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

        // JMW-0002 DEF-4: Oracle uses LISTAGG (with LEFT JOIN + GROUP BY); SQL Server uses
        // STUFF+FOR XML PATH correlated subquery (no LEFT JOIN G_DM_ITEM_MASTER_REL, no GROUP BY).
        String sql;
        if (isOracle) {
            sql = "SELECT\n" +
                "    d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,\n" +
                "    d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,\n" +
                "    d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,\n" +
                "    d.DATE_MODIFIED, d.DATE_RELEASED, d.PROJECT,\n" +
                "    r.DOCUMENT_STORED_AS,\n" +
                "    r.DOC_SUPERSEDED, d.PROGRAM_CODE,\n" +
                "    LISTAGG(pn.PART_NUMBER, ',') WITHIN GROUP (ORDER BY pn.PART_NUMBER) AS PART_NUMBERS\n" +
                "FROM DM_DOCUMENT d\n" +
                "LEFT JOIN (\n" +
                "    SELECT DMSN, BUSINESS_UNIT, DMRSN,\n" +
                "           MAX(DOCUMENT_STORED_AS) AS DOCUMENT_STORED_AS,\n" +
                "           MAX(DOC_SUPERSEDED) AS DOC_SUPERSEDED\n" +
                "    FROM DM_RELEASED\n" +
                "    GROUP BY DMSN, BUSINESS_UNIT, DMRSN\n" +
                ") r ON d.DMSN = r.DMSN\n" +
                "    AND d.BUSINESS_UNIT = r.BUSINESS_UNIT\n" +
                "    AND d.DMRSN = r.DMRSN\n" +
                "LEFT JOIN G_DM_ITEM_MASTER_REL pn ON d.DMSN = pn.DMSN AND d.BUSINESS_UNIT = pn.BUSINESS_UNIT\n" +
                "INNER JOIN DM_TYPE dt ON d.DM_TYPE_CODE = dt.DM_TYPE_CODE AND d.BUSINESS_UNIT = dt.BUSINESS_UNIT\n" +
                "WHERE d.DM_STATUS IN ('REL','OBS')\n" +
                "    AND d.FILENAME IS NOT NULL\n" +
                "    AND dt.INCLUDE_IN_DELA = 'Y'\n" +
                "    AND " + whereClause + "\n" +
                "GROUP BY d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME, d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER, d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER, d.DATE_MODIFIED, d.DATE_RELEASED, d.PROJECT, r.DOCUMENT_STORED_AS, r.DOC_SUPERSEDED, d.PROGRAM_CODE\n" +
                "ORDER BY d.DMSN ASC, d.BUSINESS_UNIT ASC";
        } else {
            // SQL Server: STUFF+FOR XML PATH works on 2008+ (vs STRING_AGG which needs 2017+)
            sql = "SELECT\n" +
                "    d.DMSN, d.BUSINESS_UNIT, d.DOC_REV, d.FILENAME,\n" +
                "    d.DOC_PATH, d.DOC_TITLE, d.DM_STATUS, d.DEPT_NUMBER,\n" +
                "    d.DM_CATEGORY, d.DM_TYPE_CODE, d.DOC_AUTHOR, d.OWNER,\n" +
                "    d.DATE_MODIFIED, d.DATE_RELEASED, d.PROJECT,\n" +
                "    r.DOCUMENT_STORED_AS,\n" +
                "    r.DOC_SUPERSEDED, d.PROGRAM_CODE,\n" +
                "    STUFF((SELECT ',' + pn.PART_NUMBER FROM G_DM_ITEM_MASTER_REL pn\n" +
                "           WHERE pn.DMSN = d.DMSN AND pn.BUSINESS_UNIT = d.BUSINESS_UNIT\n" +
                "           FOR XML PATH('')), 1, 1, '') AS PART_NUMBERS\n" +
                "FROM DM_DOCUMENT d\n" +
                "LEFT JOIN (\n" +
                "    SELECT DMSN, BUSINESS_UNIT, DMRSN,\n" +
                "           MAX(DOCUMENT_STORED_AS) AS DOCUMENT_STORED_AS,\n" +
                "           MAX(DOC_SUPERSEDED) AS DOC_SUPERSEDED\n" +
                "    FROM DM_RELEASED\n" +
                "    GROUP BY DMSN, BUSINESS_UNIT, DMRSN\n" +
                ") r ON d.DMSN = r.DMSN\n" +
                "    AND d.BUSINESS_UNIT = r.BUSINESS_UNIT\n" +
                "    AND d.DMRSN = r.DMRSN\n" +
                "INNER JOIN DM_TYPE dt ON d.DM_TYPE_CODE = dt.DM_TYPE_CODE AND d.BUSINESS_UNIT = dt.BUSINESS_UNIT\n" +
                "WHERE d.DM_STATUS IN ('REL','OBS')\n" +
                "    AND d.FILENAME IS NOT NULL\n" +
                "    AND dt.INCLUDE_IN_DELA = 'Y'\n" +
                "    AND " + whereClause + "\n" +
                "ORDER BY d.DMSN ASC, d.BUSINESS_UNIT ASC";
        }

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
            doc.setProject(rs.getString("PROJECT"));
            doc.setPartNumbers(rs.getString("PART_NUMBERS")); // JMW-0002: nullable, null = no associated part numbers
            doc.setSuperseded(rs.getString("DOC_SUPERSEDED")); // JMW-0005: 'T' if superseded, 'F'/null otherwise (DB stores T/F — see AttachmentsDAO)
            doc.setProgramCode(rs.getString("PROGRAM_CODE"));  // JMW-0004: nullable, null = no program code
            doc.setFileSizeBytes(0L); // File size not available in DM_RELEASED table
            return doc;
        }
    }
}
