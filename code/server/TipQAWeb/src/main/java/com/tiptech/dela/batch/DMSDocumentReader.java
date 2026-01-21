package com.tiptech.dela.batch;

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
import java.util.List;
import java.util.concurrent.CopyOnWriteArrayList;

/**
 * Reads DMS documents from database with pagination and resume support
 *
 * Queries DM_DOCUMENT table and retrieves document metadata for processing.
 * Supports resuming from checkpoint via lastProcessedDmsn.
 * Task 2536144: One-time sync of DMS documents to Vector DB
 *
 * IMPORTANT: @StepScope ensures a new reader instance is created for each
 * job execution, preventing state pollution from previous runs.
 *
 * @author Ragini Khandelwal
 * @version 1.0.0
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
        logger.info("DMSDocumentReader initialized");
        logger.info("  Page size: {}", pageSize);
        logger.info("  Max file size: {} MB", maxFileSizeBytes / 1048576);
        logger.info("  Resume from DMSN: {}", resumeDmsn);
        logger.info("DEBUG: Initial page index: {}", getPage());
    }

    @Override
    protected void doReadPage() {
        logger.info("═══════════════════════════════════════════════════════════════");
        logger.info("DEBUG: doReadPage() CALLED");
        logger.info("DEBUG: Reader instance hash: {}", this.hashCode());
        logger.info("DEBUG: Current page: {}", getPage());
        logger.info("DEBUG: Page size: {}", getPageSize());
        logger.info("═══════════════════════════════════════════════════════════════");

        if (results == null) {
            results = new CopyOnWriteArrayList<>();
            logger.info("DEBUG: Results list was null, created new CopyOnWriteArrayList");
        } else {
            logger.info("DEBUG: Clearing results list (previous size: {})", results.size());
            results.clear();
        }

        long lastProcessedDmsn = checkpointManager.getLastProcessedDmsn();

        // CRITICAL FIX: Use proper page-based OFFSET calculation
        // Spring Batch's AbstractPagingItemReader expects: OFFSET = page * pageSize
        // Removed checkpoint filter (DMSN > ?) to allow processing ALL documents
        // With auto-reset enabled, each job run starts fresh from DMSN 0
        // Checkpoint still tracks progress during the run for monitoring

        int pageOffset = getPage() * getPageSize();

        logger.info("READER: Fetching page {} (offset {}, checkpoint at DMSN {})",
            getPage(), pageOffset, lastProcessedDmsn);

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
            ORDER BY d.DMSN ASC
            OFFSET ? ROWS
            FETCH NEXT ? ROWS ONLY
        """;

        logger.info("DEBUG: Executing SQL query with parameters:");
        logger.info("  - offset: {}", pageOffset);
        logger.info("  - pageSize: {}", getPageSize());

        long queryStartTime = System.currentTimeMillis();
        logger.info("DEBUG: Query execution starting at {}", queryStartTime);

        List<DmsDocument> documents = jdbcTemplate.query(
            sql,
            new DmsDocumentRowMapper(),
            pageOffset,
            getPageSize()
        );

        long queryEndTime = System.currentTimeMillis();
        long queryDurationMs = queryEndTime - queryStartTime;
        logger.info("DEBUG: Query completed in {} ms", queryDurationMs);
        logger.info("DEBUG: Query returned {} documents", documents.size());

        if (!documents.isEmpty()) {
            logger.info("DEBUG: First document - DMSN: {}, BU: {}, File: {}",
                documents.get(0).getDmsn(),
                documents.get(0).getBusinessUnit(),
                documents.get(0).getFilename());
        }

        results.addAll(documents);
        logger.info("DEBUG: Results list now contains {} items", results.size());

        logger.info("READER: Retrieved {} documents", documents.size());
        logger.info("═══════════════════════════════════════════════════════════════");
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
