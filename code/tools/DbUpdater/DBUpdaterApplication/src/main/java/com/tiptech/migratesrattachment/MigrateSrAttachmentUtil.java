package com.tiptech.migratesrattachment;

import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.DatabaseConnection;
import com.tiptech.dbupdaterapplication.Log;
import com.tiptech.tipqadatamodel.domain.GVendor;
import com.tiptech.tipqadatamodel.domain.GVendorHist;
import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.GVendorSurveyHist;
import com.tiptech.tipqadatamodel.domain.SrAttachments;
import com.tiptech.tipqadatamodel.domain.SrCritAttach;
import com.tiptech.tipqadatamodel.domain.SrGrpToAttach;
import com.tiptech.tipqadatamodel.domain.SrPnCert;
import com.tiptech.tipqadatamodel.domain.SrPnCertAudit;
import com.tiptech.tipqadatamodel.domain.SrPnCertAuditExt;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.FileUtils;
import com.tiptech.util.GetSessionFactoryForConfiguration;
import javafx.util.Pair;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;

import java.sql.Blob;
import java.sql.Connection;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;

public class MigrateSrAttachmentUtil {
    private SessionFactory sessionFactory;
    private Session session;

    private Map<Pair<Long, String>, GVendor> gVendorMap = new HashMap<>();
    private Map<Long, GVendor> gVendorPkMap = new HashMap<>();
    private Map<Pair<Long, String>, List<GVendorHist>> gVendorHistMap = new HashMap<>();
    private Map<Pair<Long, String>, SrPnCert> srPnCertMap = new HashMap<>();
    private Map<Long, SrPnCert> srPnCertPkMap = new HashMap<>();
    private Map<Long, SrPnCertAuditExt> srPnCertAndAuditMap = new HashMap<>();
    private Map<Pair<Long, String>, List<SrPnCertAudit>> srPnCertAuditMap = new HashMap<>();
    private Map<Pair<Long, String>, Long> srGrpToAttachMap = new HashMap<>();
    private List<GVendor> gVendorUpdateList = new ArrayList<>();
    private List<GVendorHist> gVendorHistUpdateList = new ArrayList<>();
    private List<SrPnCert> srPnCertUpdateList = new ArrayList<>();
    private List<SrPnCertAudit> srPnCertAuditUpdateList = new ArrayList<>();
    private List<SrCritAttach> srCritAttachUpdateList = new ArrayList<>();
    private List<SrGrpToAttach> srGrpToAttachUpdateList = new ArrayList<>();
    private HashMap<ZNextKey, ZNextId> zNextIdHashMap = new HashMap<>();
    private Map<Long, byte[]> attachmentBytesMap = new HashMap<>();

    private Map<Pair<Long, String>, GVendorSurvey> gSurveyMap = new HashMap<>();
    private Map<Long, GVendorSurvey> gSurveyPkMap = new HashMap<>();
    private Map<Pair<Long, String>, List<GVendorSurveyHist>> gSurveyHistMap = new HashMap<>();
    private List<GVendorSurvey> gSurveyUpdateList = new ArrayList<>();
    private List<GVendorSurveyHist> gSurveyHistUpdateList = new ArrayList<>();
    // NEW TRACKING APPROACH - Active for resumable migration
    private List<SrAttachments> currentBatchForTracking = new ArrayList<>();

    public boolean isAttachmentExistsInSrCritBeforeMigration (ConnectionSettings connectionSettings) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = getAttachmentCntBeforeMigrationSql();
            NativeQuery query = session.createNativeQuery(sql.toString());
            long value = ((Number) query.uniqueResult()).longValue();
            return value == 0;
        } catch (Exception e) {
            return false;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private StringBuilder getAttachmentCntBeforeMigrationSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("Select count(*) \n");
        sql.append("    from SR_SETUP_HIST ssh \n");
        sql.append("    inner join  \n");
        sql.append("    (select * from SQL_UPDATE where UPDATE_FILENAME like '_200327b') su  \n");
        sql.append("    on ssh.REVISION_DATE < su.COMPLETED \n");
        sql.append("    where ssh.ATTACHMENT_GRP > 0 \n");
        return sql;
    }

    private boolean isSrCritAttachAndSrGrpToAttachEmpty (ConnectionSettings connectionSettings) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = geSrCritAttachAndSrGrpToAttachRowCountSql();
            NativeQuery query = session.createNativeQuery(sql.toString());
            long value = ((Number)query.uniqueResult()).longValue();
            return value == 0;
        } catch (Exception e) {
            return false;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private boolean isSrCritAttachAndSrGrpExistsInZNext(ConnectionSettings connectionSettings) throws Exception {
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();

            // SQL query to count rows
            String sql = "SELECT COUNT(*) FROM Z_NEXT_ID WHERE TABLE_NAME IN ('SR_GRP_TO_ATTACH', 'SR_CRIT_ATTACH')";

            NativeQuery query = session.createNativeQuery(sql);
            long value = ((Number) query.uniqueResult()).longValue();

            return value == 0;
        } catch (Exception e) {
            return false;
        } finally {
            if (session != null) {
                session.close();
            }
            if (sessionFactory != null) {
                sessionFactory.close();
            }
        }
    }


    private Date getScriptCompletionDate (ConnectionSettings connectionSettings, String fileName) throws Exception{
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql = new StringBuilder(1024);
            sql.append("    SELECT COMPLETED FROM \n");
            sql.append("    SQL_UPDATE  \n");
            sql.append("    WHERE UPDATE_FILENAME like :fileName \n");
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("fileName", fileName);
            List<Date> results = query.getResultList();
            return results.isEmpty() ? null : results.get(0);
        } catch (Exception e) {
            return null;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private StringBuilder geSrCritAttachAndSrGrpToAttachRowCountSql() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("    select SUM(counts) from  \n");
        sql.append("    ( select count(*) as counts from SR_CRIT_ATTACH  \n");
        sql.append("    union all  \n");
        sql.append("    select count(*) as counts from SR_GRP_TO_ATTACH) temp \n");
        return sql;
    }

    public void transferAttachmentsAfterMigration(ConnectionSettings connectionSettings) throws Exception{
        // START TIMER - Track total transfer time
        long startTime = System.currentTimeMillis();
        Log.appendLog("=============================================================");
        Log.appendLog("SR_ATTACHMENTS TRANSFER (AFTER MIGRATION) STARTED");
        Log.appendLog("Start time: " + new Date());
        Log.appendLog("=============================================================");

        AttachmentGroupState state = new AttachmentGroupState("", 0l, 0l, 0l, 0l, 0l);
        int batchSize = 1000;  // Process 1000 records at a time
        int batchCount = 0;
        int totalRecordsTransferred = 0;
        // OLD APPROACH - Commented out, using tracking table instead
        //int offset = 0;
        //get SR_ATTACHMENT migration script completion datetime
        Date srAttachmentScriptCompletionDate = getScriptCompletionDate(connectionSettings, "_200327b");
        //get G_VENDOR_HIST migration script completion datetime
        Date gVendorScriptCompletionDate = getScriptCompletionDate(connectionSettings, "_210616c");
        //create data maps for migration
        createDataMapsForMigration(connectionSettings, true);
        //get all new records from sr_grp_to_attach which is not related to sr_setup
        getSrGrpToAttach(connectionSettings);

        while (true) {
            //load/reload ZNext map
            createZNextIdHashMap(connectionSettings);
            // NEW TRACKING APPROACH - Using LEFT JOIN to exclude already-migrated records
            List<SrAttachments> attachments = getSrAttachmentsInBatch(connectionSettings, batchSize);
            if (attachments == null || attachments.isEmpty()){
                break;
            }
            //offset += batchSize;
            transferAttachments(connectionSettings, attachments, state, srAttachmentScriptCompletionDate, gVendorScriptCompletionDate);
            //clear ZNext map
            zNextIdHashMap.clear();
            // Clear processed data to Free Memory
            clearProcessedBatchCollection();
        }
    }

    private void transferAttachments(
            ConnectionSettings connectionSettings, List<SrAttachments> srAttachmentsList, AttachmentGroupState state,
            Date srAttachmentScriptCompletionDate, Date gVendorScriptCompletionDate
    ) throws Exception {
        // Store current batch for atomic tracking
        currentBatchForTracking = new ArrayList<>(srAttachmentsList);
        for (SrAttachments srAttachment : srAttachmentsList) {
            if (state.getLastGroup() == srAttachment.getAttachmentGrp() && state.getOldBusinessUnit().equals(srAttachment.getBusinessUnit())) {
                state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
            } else {
                Pair<Long, String> pair = new Pair<>(srAttachment.getAttachmentGrp(), srAttachment.getBusinessUnit());
                //checks if srAttachment exists in GVendorHist and added to the Sr_Attachment table before migration
                if (gVendorHistMap.containsKey(pair) && isSrAttachmentBelongsToGVendor(pair, gVendorScriptCompletionDate)) {
                    GVendorHist gVendorHist = gVendorHistMap.get(pair).get(0);
                    long gVendorPk = gVendorHist.getGVendorPk();
                    GVendor gVendor = gVendorPkMap.get(gVendorPk);
                    //attachment group in GVendor is equal to the GVendorHist table. attachment group might be updated after migration
                    if (gVendor.getAttachmentGrp() == srAttachment.getAttachmentGrp()) {
                        //checks if same attachment group exists in srPnCertAudit table or not. if exists in srPnCertAudit(updated after migration so there must be entries in srGrpToAttach for srPnCert) or srGrpToAttach has no data for this attachment group, that's mean attachment group of gvendor is not updated after migration. so create new rows.
                        if (srPnCertAuditMap.containsKey(pair) || !srGrpToAttachMap.containsKey(pair)) {
                            state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                            state.setNextGroup(getZNextIdAndAddToHashMap("SR_GRP_TO_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT_GRP"));
                            addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), 0l);
                            addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), 0l);
                            state.setLastAtRev(0l);

                            addCorrespondingGVendorRecordForUpdate(srAttachment, state.getNextGroup());
                            //if srGrpToAttach has data that means it updated after migration so just merge the attachments
                        } else if (srGrpToAttachMap.containsKey(pair)) {
                            state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                            state.setNextGroup(gVendor.getAttachmentGrp());
                            state.setLastAtRev(srGrpToAttachMap.get(pair));
                            addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                            addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
                        }
                        //attachment group of gVendor updated after migration. merge srAttachment to the existing entry
                    } else if (gVendor.getAttachmentGrp() > 0){
                        state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                        state.setNextGroup(gVendor.getAttachmentGrp());
                        state.setLastAtRev(srGrpToAttachMap.getOrDefault(pair, 0l));
                        addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                        addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
                    }
                } else if (srPnCertAuditMap.containsKey(pair) && isSrAttachmentBelongsToPnCert(pair, srAttachmentScriptCompletionDate)) {
                    SrPnCertAudit srPnCertAudit = srPnCertAuditMap.get(pair).get(0);
                    long pnCertAuditPk = srPnCertAudit.getSrPnCertAuditPk();
                    SrPnCert pnCert = null;
                    if (srPnCertAndAuditMap.get(pnCertAuditPk) != null) {
                        long pnCertPk = srPnCertAndAuditMap.get(pnCertAuditPk).getSrPnCertPk();
                        pnCert = srPnCertPkMap.get(pnCertPk);
                    }

                    if (pnCert == null || (pnCert.getPnCertAttachmentGrp() == srAttachment.getAttachmentGrp())) {
                        if (gVendorHistMap.containsKey(pair) || !srGrpToAttachMap.containsKey(pair)) {
                            state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                            state.setNextGroup(getZNextIdAndAddToHashMap("SR_GRP_TO_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT_GRP"));
                            addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), 0l);
                            addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), 0l);
                            state.setLastAtRev(0l);
                            addCorrespondingPnCertRecordForUpdate(srAttachment, state.getNextGroup());
                        }  else if (srGrpToAttachMap.containsKey(pair)) {
                            state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                            state.setNextGroup(srAttachment.getAttachmentGrp());
                            state.setLastAtRev(srGrpToAttachMap.get(pair));
                            addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                            addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
                        }
                    } else if (pnCert.getPnCertAttachmentGrp() > 0){
                        state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                        state.setNextGroup(pnCert.getPnCertAttachmentGrp());
                        state.setLastAtRev(srGrpToAttachMap.getOrDefault(pair, 0l));
                        addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                        addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
                    }
                } else if (gSurveyHistMap.containsKey(pair)) {
                    GVendorSurveyHist gSurveyHist = gSurveyHistMap.get(pair).get(0);
                    long gSurveyPk = gSurveyHist.getGVendorSurveyPk();
                    GVendorSurvey gSurvey = gSurveyPkMap.get(gSurveyPk);
                    if (gSurvey.getAttachmentGrp() == srAttachment.getAttachmentGrp()) {
                        if (!srGrpToAttachMap.containsKey(pair)) {
                            state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                            state.setNextGroup(getZNextIdAndAddToHashMap("SR_GRP_TO_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT_GRP"));
                            addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), 0l);
                            addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), 0l);
                            state.setLastAtRev(0l);

                            addCorrespondingGVendorSurveyRecordForUpdate(srAttachment, state.getNextGroup());
                            //if srGrpToAttach has data that means it updated after migration so just merge the attachments
                        } else if (srGrpToAttachMap.containsKey(pair)) {
                            state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                            state.setNextGroup(gSurvey.getAttachmentGrp());
                            state.setLastAtRev(srGrpToAttachMap.get(pair));
                            addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                            addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
                        }
                    } else if (gSurvey.getAttachmentGrp() > 0){
                        state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                        state.setNextGroup(gSurvey.getAttachmentGrp());
                        state.setLastAtRev(srGrpToAttachMap.getOrDefault(pair, 0l));
                        addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), state.getLastAtRev());
                        addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), state.getLastAtRev());
                    }
                }
            }
            state.setOldBusinessUnit(srAttachment.getBusinessUnit());
            state.setLastGroup(srAttachment.getAttachmentGrp());
        }
        inserOrUpdateZNextId(connectionSettings);
        insertRecordToSrCritAttachAndSrGrpToAttach(connectionSettings);
        //save the updated records(g_vendor/g_vendor_hist/pn_cert/pn_cert_audit) to the database
        updateCorrespondingRecord(connectionSettings);
    }

    private boolean isSrAttachmentBelongsToGVendor(Pair<Long, String> pair, Date gVendorScriptCompletionDate) {
        if (gVendorHistMap.containsKey(pair)) {
            List<GVendorHist> gVendorHistList = gVendorHistMap.getOrDefault(pair, new ArrayList<>());
            for (GVendorHist gVendorHist : gVendorHistList) {
                if ((gVendorHist.getDateModified() == null) || (gVendorHist.getDateModified().compareTo(gVendorScriptCompletionDate) <= 0)) {
                    return true;
                }
            }
        }
        return false;
    }

    private boolean isSrAttachmentBelongsToPnCert(Pair<Long, String> pair, Date srAttachmentScriptCompletionDate) {
        if (srPnCertAuditMap.containsKey(pair)) {
            List<SrPnCertAudit> srPnCertAuditList = srPnCertAuditMap.getOrDefault(pair, new ArrayList<>());
            for (SrPnCertAudit srPnCertAudit : srPnCertAuditList) {
                if ((srPnCertAudit.getChangeDate() == null) || (srPnCertAudit.getChangeDate().compareTo(srAttachmentScriptCompletionDate) <= 0)) {
                    return true;
                }
            }
        }
        return false;
    }



    public void executeSRAttachmentMigration(ConnectionSettings connectionSettings) throws Exception {
        // Create tracking table for crash recovery (only created when migration runs)
        createMigrationTrackingTableIfNeeded(connectionSettings);

        AttachmentGroupState state = new AttachmentGroupState("", 0l, 0l, 0l, 0l, 0l);
        int batchSize = 1000;  // Process 1000 records at a time
        //int offset = 0;

        boolean isTableEmpty = isSrCritAttachAndSrGrpToAttachEmpty(connectionSettings);
        boolean isTablesExistsInZNext = isSrCritAttachAndSrGrpExistsInZNext(connectionSettings);
        if(!(isTableEmpty && isTablesExistsInZNext)) {
            createDataMapsForMigration(connectionSettings, false);
        }
        while (true) {
          //load/reload ZNext map
            createZNextIdHashMap(connectionSettings);
            // NEW TRACKING APPROACH - Using LEFT JOIN to exclude already-migrated records
            List<SrAttachments> attachments = getSrAttachmentsInBatch(connectionSettings, batchSize);
            if (attachments == null || attachments.isEmpty()){
                break;
            }
            //offset += batchSize;
            migrateSRAttachments(connectionSettings, attachments, state, (isTableEmpty && isTablesExistsInZNext));
            //clear ZNext map
            zNextIdHashMap.clear();
            // Clear processed data to Free Memory
            clearProcessedBatchCollection();
        }
        // Drop tracking table now that migration is complete
        dropMigrationTrackingTable(connectionSettings);
    }

    private void createMigrationTrackingTableIfNeeded(ConnectionSettings connectionSettings) {
        SessionFactory createSessionFactory = null;
        Session createSession = null;

        try {
            // Create session to get JDBC connection (same pattern used at lines 708, 778)
            createSessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            createSession = createSessionFactory.openSession();

            // Detect database type
            final String databaseType = connectionSettings.getDatabaseType();
            final String trackingTableCheck = "mssql".equalsIgnoreCase(databaseType) ? "dbo.SR_ATTACH_MIGRATION_TRACK" : "SR_ATTACH_MIGRATION_TRACK";

            // Check if table already exists using raw JDBC via session.doReturningWork()
            boolean tableExists = createSession.doReturningWork(connection -> {
                try {
                    String checkSql = "SELECT COUNT(*) FROM " + trackingTableCheck + " WHERE 1=0";
                    DatabaseConnection.executeSql(connection, checkSql);
                    return true;  // Table exists
                } catch (Exception checkEx) {
                    return false; // Table doesn't exist
                }
            });

            if (!tableExists) {
                String createTableSql;
                String createIndexSql;

                if ("oracle".equalsIgnoreCase(databaseType)) {
                    // Oracle syntax (no schema qualification needed - uses current user schema)
                    createTableSql = "CREATE TABLE SR_ATTACH_MIGRATION_TRACK (" +
                            "SR_ATTACHMENTS_PK NUMBER(10,0) NOT NULL, " +
                            "BUSINESS_UNIT VARCHAR2(3) NOT NULL, " +
                            "MIGRATION_DATE DATE DEFAULT SYSDATE NOT NULL, " +
                            "CONSTRAINT pk_sr_attach_mig_track PRIMARY KEY (SR_ATTACHMENTS_PK, BUSINESS_UNIT))";
                    createIndexSql = "CREATE INDEX idx_sr_attach_mig_pk ON SR_ATTACH_MIGRATION_TRACK(SR_ATTACHMENTS_PK)";
                } else if ("mssql".equalsIgnoreCase(databaseType)) {
                    // SQL Server syntax with explicit dbo schema
                    createTableSql = "CREATE TABLE dbo.SR_ATTACH_MIGRATION_TRACK (" +
                            "SR_ATTACHMENTS_PK NUMERIC(10, 0) NOT NULL, " +
                            "BUSINESS_UNIT NVARCHAR(3) NOT NULL, " +
                            "MIGRATION_DATE DATETIME NOT NULL DEFAULT GETDATE(), " +
                            "CONSTRAINT pk_sr_attach_mig_track PRIMARY KEY (SR_ATTACHMENTS_PK, BUSINESS_UNIT))";
                    createIndexSql = "CREATE INDEX idx_sr_attach_mig_pk ON dbo.SR_ATTACH_MIGRATION_TRACK(SR_ATTACHMENTS_PK)";
                } else {
                    throw new RuntimeException("Unsupported database type: " + databaseType + ". Expected 'oracle' or 'mssql'.");
                }
                // Create table using raw JDBC via session.doWork() (same pattern as SQL scripts)
                final String finalCreateTableSql = createTableSql;
                final String finalCreateIndexSql = createIndexSql;

                createSession.doWork(connection -> {
                    DatabaseConnection.runSql(connection, finalCreateTableSql);
                    DatabaseConnection.runSql(connection, finalCreateIndexSql);
                });
            }

        } catch (Exception e) {
            throw new RuntimeException("Failed to create tracking table for crash recovery", e);
        } finally {
            if (createSession != null) {
                try {
                    createSession.close();
                } catch (Exception closeEx) {
                    // Ignore close errors
                }
            }
            if (createSessionFactory != null) {
                try {
                    createSessionFactory.close();
                } catch (Exception closeEx) {
                    // Ignore close errors
                }
            }
        }
    }

    private void dropMigrationTrackingTable(ConnectionSettings connectionSettings) {
        SessionFactory dropSessionFactory = null;
        Session dropSession = null;
        Transaction tx = null;

        try {
            // Create new session for drop operation (separate transaction from migration)
            dropSessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            dropSession = dropSessionFactory.openSession();
            tx = dropSession.beginTransaction();
            // Use schema-qualified name for SQL Server
            String databaseType = connectionSettings.getDatabaseType();
            String trackingTableName = "mssql".equalsIgnoreCase(databaseType) ? "dbo.SR_ATTACH_MIGRATION_TRACK" : "SR_ATTACH_MIGRATION_TRACK";
            // Check if table exists before attempting drop
            boolean tableExists = true;
            try {
                String checkSql = "SELECT COUNT(*) FROM " + trackingTableName + " WHERE 1=0";
                dropSession.createNativeQuery(checkSql).getResultList();
            } catch (Exception checkEx) {
                tableExists = false;
            }
            if (tableExists) {
                // Drop the tracking table (index idx_sr_attach_mig_pk is automatically dropped)
                String dropSql = "DROP TABLE " + trackingTableName;
                dropSession.createNativeQuery(dropSql).executeUpdate();
            }
            tx.commit();

        } catch (Exception e) {
            // Rollback transaction if drop failed
            if (tx != null) {
                try {
                    tx.rollback();
                } catch (Exception rollbackEx) {
                    // Ignore rollback errors
                }
            }
            // Don't throw exception - migration is complete, drop is just cleanup
        } finally {
            if (dropSession != null) {
                try {
                    dropSession.close();
                } catch (Exception closeEx) {
                    // Ignore close errors
                }
            }
            if (dropSessionFactory != null) {
                try {
                    dropSessionFactory.close();
                } catch (Exception closeEx) {
                    // Ignore close errors
                }
            }
        }
    }

    private void migrateSRAttachments(
            ConnectionSettings connectionSettings, List<SrAttachments> srAttachmentsList, AttachmentGroupState state,
            boolean isTableEmpty
    ) throws Exception {
        // Store current batch for atomic tracking insert (must happen in same transaction as migration)
        currentBatchForTracking = new ArrayList<>(srAttachmentsList);
        if (isTableEmpty) {
            for (SrAttachments srAttachment : srAttachmentsList) {
                if (!state.getOldBusinessUnit().isEmpty() && !state.getOldBusinessUnit().equals(srAttachment.getBusinessUnit())) {
                    addToZNextIdHashMap(state.getOldBusinessUnit(), "SR_CRIT_ATTACH", "ATTACHMENT", state.getLastAtSn());
                    addToZNextIdHashMap(state.getOldBusinessUnit(), "SR_GRP_TO_ATTACH", "ATTACHMENT_GRP", state.getLastGroup());
                }
                state.setOldBusinessUnit(srAttachment.getBusinessUnit());
                state.setLastAtSn(srAttachment.getAtSn());
                state.setLastGroup(srAttachment.getAttachmentGrp());
                addSrGrpToAttachToUpdateList(state.getLastGroup(), state.getLastAtSn(), state.getOldBusinessUnit(), 0l);
                addSrCritAttachToUpdateList(srAttachment, state.getLastAtSn(), 0l);
            }
            if (!state.getOldBusinessUnit().isEmpty()) {
                addToZNextIdHashMap(state.getOldBusinessUnit(), "SR_CRIT_ATTACH", "ATTACHMENT", state.getLastAtSn());
                addToZNextIdHashMap(state.getOldBusinessUnit(), "SR_GRP_TO_ATTACH", "ATTACHMENT_GRP", state.getLastGroup());
            }
            inserOrUpdateZNextId(connectionSettings);
            insertRecordToSrCritAttachAndSrGrpToAttach(connectionSettings);
        } else {
            // SR_CRIT_ATTACH or SR_GRP_TO_ATTACH has pre-existing data
            for (SrAttachments srAttachment : srAttachmentsList) {
                if (state.getLastGroup() == srAttachment.getAttachmentGrp() && state.getOldBusinessUnit().equals(srAttachment.getBusinessUnit())) {
                    state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                } else {
                    state.setNextAtSn(getZNextIdAndAddToHashMap("SR_CRIT_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT"));
                    state.setNextGroup(getZNextIdAndAddToHashMap("SR_GRP_TO_ATTACH", srAttachment.getBusinessUnit(), "ATTACHMENT_GRP"));
                }
                addSrGrpToAttachToUpdateList(state.getNextGroup(), state.getNextAtSn(), srAttachment.getBusinessUnit(), 0l);
                addSrCritAttachToUpdateList(srAttachment, state.getNextAtSn(), 0l);

                //update attachment group of the corresponding record(g_vendor/g_vendor_hist/pn_cert/pn_cert_audit)
                if (state.getLastGroup() != srAttachment.getAttachmentGrp() || !state.getOldBusinessUnit().equals(srAttachment.getBusinessUnit())) {
                    addCorrespondingGVendorRecordForUpdate(srAttachment, state.getNextGroup());
                    addCorrespondingPnCertRecordForUpdate(srAttachment, state.getNextGroup());
                    addCorrespondingGVendorSurveyRecordForUpdate(srAttachment, state.getNextGroup());
                }

                state.setOldBusinessUnit(srAttachment.getBusinessUnit());
                state.setLastGroup(srAttachment.getAttachmentGrp());
            }
            inserOrUpdateZNextId(connectionSettings);
            insertRecordToSrCritAttachAndSrGrpToAttach(connectionSettings);
            //save the updated records(g_vendor/g_vendor_hist/pn_cert/pn_cert_audit) to the database
            updateCorrespondingRecord(connectionSettings);
        }
    }



    private void addToZNextIdHashMap(String businessUnit, String tableName, String filedName, long nextId) {
        ZNextKey zNextKey = new ZNextKey(businessUnit, tableName, filedName);
        ZNextId zNextId = zNextIdHashMap.getOrDefault(zNextKey, null);
        if ( zNextId == null ) {
            zNextId = new ZNextId( 0, tableName, filedName, nextId, businessUnit );
        } else {
            zNextId.setNextId( nextId );
        }

        zNextIdHashMap.put(zNextKey, zNextId);
    }

    private long getZNextIdAndAddToHashMap(String tableName, String businessUnit, String fieldName) {
        ZNextKey zNextKey = new ZNextKey(businessUnit, tableName, fieldName);

        ZNextId zNextId = zNextIdHashMap.getOrDefault(zNextKey, null);
        if ( zNextId == null ) {
            zNextId = new ZNextId( 0, tableName, fieldName, 1, businessUnit );
            zNextIdHashMap.put(zNextKey, zNextId);
        } else {
            Long nextId = zNextId.getNextId();
            zNextId.setNextId( nextId + 1 );
            zNextIdHashMap.put(zNextKey, zNextId);
        }
        return zNextId.getNextId();
    }

    private void insertRecordToSrCritAttachAndSrGrpToAttach(ConnectionSettings connectionSettings) throws Exception {
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.doWork(connection -> connection.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED)); // Set lower isolation level
            Transaction tx = session.beginTransaction();
            tx.setTimeout(5000);
            int batchSize = 500;
            int count = 0;

            for (SrGrpToAttach srGrpToAttach : srGrpToAttachUpdateList) {
                session.persist(srGrpToAttach);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }

            count = 0;
            for (SrCritAttach srCritAttach : srCritAttachUpdateList) {
                session.persist(srCritAttach);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }
            // INSERT TRACKING RECORDS - Must commit atomically with migration
            if (currentBatchForTracking != null && !currentBatchForTracking.isEmpty()) {
                // Check if tracking table exists (graceful degradation for backward compatibility)
                // Use dbo schema qualification for SQL Server
                String databaseType = connectionSettings.getDatabaseType();
                String trackingTableName = "mssql".equalsIgnoreCase(databaseType) ? "dbo.SR_ATTACH_MIGRATION_TRACK" : "SR_ATTACH_MIGRATION_TRACK";
                boolean trackingTableExists = true;

                try {
                    String checkSql = "SELECT COUNT(*) FROM " + trackingTableName + " WHERE 1=0";
                    session.createNativeQuery(checkSql).getResultList();
                } catch (Exception tableCheckEx) {
                    trackingTableExists = false;
                   }

                if (trackingTableExists) {
                    for (SrAttachments attachment : currentBatchForTracking) {
                        String trackSql = "INSERT INTO " + trackingTableName + " " +
                                "(SR_ATTACHMENTS_PK, BUSINESS_UNIT, MIGRATION_DATE) " +
                                "VALUES (:pk, :bu, CURRENT_TIMESTAMP)";
                        NativeQuery trackQuery = session.createNativeQuery(trackSql);
                        trackQuery.setParameter("pk", attachment.getSrAttachmentsPk());
                        trackQuery.setParameter("bu", attachment.getBusinessUnit());
                        trackQuery.executeUpdate();
                    }
                }
            }
            tx.commit();
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private void updateCorrespondingRecord(ConnectionSettings connectionSettings) throws Exception {
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.doWork(connection -> connection.setTransactionIsolation(Connection.TRANSACTION_READ_COMMITTED)); // Set lower isolation level
            Transaction tx = session.beginTransaction();
            tx.setTimeout(5000);
            int batchSize = 500;
            int count = 0;

            // Batch process GVendor updates
            for (GVendor gVendor : gVendorUpdateList) {
                updateGVendorRecord(gVendor);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }

            // Batch process GVendorHist updates
            count = 0;
            for (GVendorHist gVendorHist : gVendorHistUpdateList) {
                updateGVendorHistRecord(gVendorHist);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }
            // Batch process SrPnCert updates
            count = 0;
            for (SrPnCert srPnCert : srPnCertUpdateList) {
                updateSrPnCertRecord(srPnCert);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }

            // Batch process SrPnCertAudit updates
            count = 0;
            for (SrPnCertAudit srPnCertAudit : srPnCertAuditUpdateList) {
                updateSrPnCertAuditRecord(srPnCertAudit);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }

            // Batch process GVendorSurvey updates
            for (GVendorSurvey survey : gSurveyUpdateList) {
                updateGVendorSurveyRecord(survey);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }

            // Batch process GVendorSurveyHist updates
            count = 0;
            for (GVendorSurveyHist surveyHist : gSurveyHistUpdateList) {
                updateGVendorSurveyHistRecord(surveyHist);
                if (++count % batchSize == 0) {
                    session.flush();
                    session.clear();
                }
            }
            tx.commit();
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private void addCorrespondingGVendorRecordForUpdate(SrAttachments srAttachment, long nextGroup){
        Pair<Long, String> pair = new Pair<>(srAttachment.getAttachmentGrp(), srAttachment.getBusinessUnit());
        if (gVendorMap.containsKey(pair)) {
            GVendor gVendor = gVendorMap.get(pair);
            gVendor.setAttachmentGrp(nextGroup);
            gVendorUpdateList.add(gVendor);
        }
        if (gVendorHistMap.containsKey(pair)) {
            List<GVendorHist> gVendorHistList = gVendorHistMap.getOrDefault(pair, new ArrayList<>());
            for (GVendorHist gVendorHist: gVendorHistList) {
                gVendorHist.setAttachmentGrp(nextGroup);
                gVendorHistUpdateList.add(gVendorHist);
            }
        }
    }

    private void addCorrespondingGVendorSurveyRecordForUpdate(SrAttachments srAttachment, long nextGroup){
        Pair<Long, String> pair = new Pair<>(srAttachment.getAttachmentGrp(), srAttachment.getBusinessUnit());
        if (gSurveyMap.containsKey(pair)) {
            GVendorSurvey survey = gSurveyMap.get(pair);
            survey.setAttachmentGrp(nextGroup);
            gSurveyUpdateList.add(survey);
        }
        if (gSurveyHistMap.containsKey(pair)) {
            List<GVendorSurveyHist> surveyHistList = gSurveyHistMap.getOrDefault(pair, new ArrayList<>());
            for (GVendorSurveyHist surveyHist: surveyHistList) {
                surveyHist.setAttachmentGrp(nextGroup);
                gSurveyHistUpdateList.add(surveyHist);
            }
        }
    }

    private void addCorrespondingPnCertRecordForUpdate(SrAttachments srAttachment, long nextGroup){
        Pair<Long, String> pair = new Pair<>(srAttachment.getAttachmentGrp(), srAttachment.getBusinessUnit());
        if (srPnCertMap.containsKey(pair)) {
            SrPnCert srPnCert = srPnCertMap.get(pair);
            srPnCert.setPnCertAttachmentGrp(nextGroup);
            srPnCertUpdateList.add(srPnCert);
        }
        if (srPnCertAuditMap.containsKey(pair)) {
            List<SrPnCertAudit> srPnCertAuditList= srPnCertAuditMap.getOrDefault(pair, new ArrayList<>());
            for (SrPnCertAudit srPnCertAudit: srPnCertAuditList) {
                srPnCertAudit.setPnCertAttachmentGrp(nextGroup);
                srPnCertAuditUpdateList.add(srPnCertAudit);
            }
        }
    }


    private void inserOrUpdateZNextId (ConnectionSettings connectionSettings) {
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(1000);
            for (ZNextKey zNextKey: zNextIdHashMap.keySet()) {
                ZNextId zNextId = zNextIdHashMap.get(zNextKey);
                if (zNextId.getZNextIdPk() == 0) {
                    session.save( zNextId );
                } else {
                    session.update( zNextId );
                }
            }
            tx.commit();
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private void addSrGrpToAttachToUpdateList(long attachment_grp, long at_sn, String business_unit, long atRev){
        SrGrpToAttach srGrpToAttach = new SrGrpToAttach();
        srGrpToAttach.setAttachmentGrp(attachment_grp);
        srGrpToAttach.setAtSn(at_sn);
        srGrpToAttach.setAtRev(atRev);
        srGrpToAttach.setRStatus("A");
        srGrpToAttach.setBusinessUnit(business_unit);
        srGrpToAttachUpdateList.add(srGrpToAttach);
    }

    private void addSrCritAttachToUpdateList(SrAttachments srAttachment, long atSn, long atRev) throws SQLException {
        SrCritAttach srCritAttach = new SrCritAttach();
        srCritAttach.setAtSn(atSn);
        srCritAttach.setAtRev(atRev);
        srCritAttach.setFilename(srAttachment.getFilename());
        srCritAttach.setStoreFile(srAttachment.getStoreFile() != null? srAttachment.getStoreFile(): "T");
        srCritAttach.setBusinessUnit(srAttachment.getBusinessUnit());
        srCritAttach.setStoreDoc(srAttachment.getStoreDoc());
        srCritAttach.setDmsn(srAttachment.getDmsn());
        srCritAttach.setDmsnBusinessUnit(srAttachment.getDmsnBusinessUnit());
        srCritAttach.setDocRev(srAttachment.getDocRev());
        srCritAttach.setDocViewed(srAttachment.getDocViewed());
        srCritAttach.setProprietary(srAttachment.getProprietary());
        //convert byte[] to blob and remove the byte[] from map
        byte[] bytes = attachmentBytesMap.get(srAttachment.getSrAttachmentsPk());
        Blob blob = null;
        if (bytes != null) {
            blob = FileUtils.convertBytesToBlob( bytes );
        }
        srCritAttach.setAttachment(blob);
        attachmentBytesMap.remove(srAttachment.getSrAttachmentsPk());
        srCritAttachUpdateList.add(srCritAttach);
    }


    // NEW TRACKING APPROACH - No offset needed, LEFT JOIN excludes migrated records
    private List<SrAttachments> getSrAttachmentsInBatch(ConnectionSettings connectionSettings, int batchSize) throws Exception {
        // NEW TRACKING APPROACH - Query excludes already-migrated records using LEFT JOIN with tracking table
        // Use dbo schema qualification for SQL Server to bypass Hibernate metadata cache issues
        String databaseType = connectionSettings.getDatabaseType();
        String trackingTableName = "mssql".equalsIgnoreCase(databaseType) ? "dbo.SR_ATTACH_MIGRATION_TRACK" : "SR_ATTACH_MIGRATION_TRACK";

        StringBuilder sql  = new StringBuilder();
        sql.append(" SELECT sa.* \n");
        sql.append(" FROM SR_ATTACHMENTS sa \n");
        sql.append(" LEFT JOIN ").append(trackingTableName).append(" mt \n");
        sql.append("   ON sa.SR_ATTACHMENTS_PK = mt.SR_ATTACHMENTS_PK \n");
        sql.append("   AND sa.BUSINESS_UNIT = mt.BUSINESS_UNIT \n");
        sql.append(" WHERE sa.R_STATUS = 'A' \n");
        sql.append("   AND mt.SR_ATTACHMENTS_PK IS NULL \n");  // Exclude already-migrated records
        sql.append(" ORDER BY sa.BUSINESS_UNIT, sa.ATTACHMENT_GRP, sa.AT_SN \n");

        // OLD APPROACH - Commented out, caused offset performance degradation
        /*StringBuilder sql  = new StringBuilder();
        sql.append(" SELECT SR_ATTACHMENTS_PK, AT_SN, ATTACHMENT_GRP, R_STATUS, FILENAME, STORE_FILE, ATTACHMENT, BUSINESS_UNIT, STORE_DOC, DMSN, PROPRIETARY, DMSN_BUSINESS_UNIT, DOC_REV, DOC_VIEWED FROM SR_ATTACHMENTS \n");
        sql.append(" WHERE R_STATUS = 'A' \n");
        sql.append(" ORDER BY BUSINESS_UNIT, ATTACHMENT_GRP, AT_SN \n");*/

        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            Transaction tx = session.beginTransaction();
            tx.setTimeout(5000);

            NativeQuery query = session.createNativeQuery(sql.toString());
            query.addEntity(SrAttachments.class);
            // NEW TRACKING APPROACH - No offset needed, LEFT JOIN filters unmigrated records
            //query.setFirstResult(offset);  // OLD APPROACH - Commented out
            query.setMaxResults(batchSize);
            List<SrAttachments> srAttachmentsList = query.list();
            for(SrAttachments srAttachment: srAttachmentsList) {
                byte[] attachment = FileUtils.convertBlobToBytesAndFreeBlob(srAttachment.getAttachment());
                attachmentBytesMap.put(srAttachment.getSrAttachmentsPk(), attachment); // Materialize into byte[]
                srAttachment.setAttachment(null);
            }
            return srAttachmentsList;
        } catch (Exception e) {
            throw new RuntimeException("Failed to query SR_ATTACHMENTS for migration", e);
        } finally {
            if (session != null) {
                try {
                    session.close();
                } catch (Exception closeEx) {
                    // Ignore close errors
                }
            }
            if (sessionFactory != null) {
                try {
                    sessionFactory.close();
                } catch (Exception closeEx) {
                    // Ignore close errors
                }
            }
        }
    }

    private List<SrGrpToAttach> getSrGrpToAttach(ConnectionSettings connectionSettings) throws Exception {
        StringBuilder sql  = new StringBuilder();
        sql.append(" SELECT SR_GRP_TO_ATTACH_PK, ATTACHMENT_GRP, AT_SN, AT_REV, R_STATUS, BUSINESS_UNIT FROM SR_GRP_TO_ATTACH sgta \n");
        sql.append(" WHERE not exists \n");
        sql.append(" ( SELECT * from SR_SETUP_HIST ssh where sgta.ATTACHMENT_GRP = ssh.ATTACHMENT_GRP and sgta.BUSINESS_UNIT = ssh.BUSINESS_UNIT ) \n");

        List<SrGrpToAttach> srGrpToAttachList = queryList(connectionSettings, sql.toString(), SrGrpToAttach.class);
        for (SrGrpToAttach srGrpToAttach : srGrpToAttachList) {
            srGrpToAttachMap.put(new Pair(srGrpToAttach.getAttachmentGrp(), srGrpToAttach.getBusinessUnit()), srGrpToAttach.getAtRev());
        }
        return srGrpToAttachList;
    }

    private void createZNextIdHashMap(ConnectionSettings connectionSettings) throws Exception {
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            StringBuilder sql  = new StringBuilder();
            sql.append(" SELECT * FROM Z_NEXT_ID WHERE Z_NEXT_ID.TABLE_NAME in( :tableName1, :tableName2 ) \n");
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("tableName1", "SR_GRP_TO_ATTACH");
            query.setParameter("tableName2", "SR_CRIT_ATTACH");
            query.addEntity(ZNextId.class);
            List<ZNextId> zNextIdList = query.list();
            for (ZNextId zNextId : zNextIdList) {
                ZNextKey zNextKey = new ZNextKey(zNextId.getBusinessUnit(), zNextId.getTableName(), zNextId.getFieldName());
                zNextIdHashMap.put(zNextKey, zNextId);
            }
        } catch (Exception e) {
            throw e;
        } finally {
            session.close();
            sessionFactory.close();
        }
    }


    private void createDataMapsForMigration(ConnectionSettings connectionSettings, boolean createPnCertAuditExtMap) throws Exception {
        //sql for G_VENDOR
        StringBuilder sql = selectQueryForGVendor();
        createGVendorsMap(connectionSettings, sql.toString());

        //sql for G_VENDOR_HIST
        sql = selectQueryForGVendorHist();
        createGVendorHistMap(connectionSettings, sql.toString());

        //sql for SR_PN_CERT
        sql = selectQueryForSrPnCert();
        createSrPnCertMap(connectionSettings, sql.toString());

        //sql for SR_PN_CERT_AUDIT
        sql = selectQueryForSrPnCertAudit();
        createSrPnCertAuditMap(connectionSettings, sql.toString());

        if (createPnCertAuditExtMap) {
            //sql for SR_PN_CERT_AUDIT_EXT
            sql = selectQueryForSrPnCertAuditExt();
            createSrPnCertAndAuditExtMap(connectionSettings, sql.toString());
        }

        //sql for G_VENDOR_SURVEY
        sql = selectQueryForGVendorSurvey();
        createGVendorsSurveyMap(connectionSettings, sql.toString());

        //sql for G_VENDOR_SURVEY_HIST
        sql = selectQueryForGVendorSurveyHist();
        createGVendorSurveyHistMap(connectionSettings, sql.toString());
    }

    private <T> List<T> queryList(ConnectionSettings connectionSettings, String sql, Class<T> domain) throws Exception {
        try {
            sessionFactory = new GetSessionFactoryForConfiguration().getSessionFactoryForConfiguration(connectionSettings);
            session = sessionFactory.openSession();
            session.beginTransaction();
            NativeQuery query = session.createNativeQuery(sql);
            List<Object[]> queryResponse = query.list();
            return setDomainFromQueryResponse(domain, queryResponse);
        } catch (Exception e) {
            return new ArrayList<>();
        } finally {
            session.close();
            sessionFactory.close();
        }
    }

    private <T> List<T> setDomainFromQueryResponse(Class<T> domain, List<Object[]> queryResponse) throws Exception {
        String className = domain.getSimpleName();
        List response = new ArrayList<>();
        switch (className) {
            case "GVendor":
                for (Object[] item : queryResponse) {
                    response.add(new GVendor(item));
                }
                break;
            case "GVendorHist":
                for (Object[] item : queryResponse) {
                    response.add(new GVendorHist(item));
                }
                break;
            case "SrPnCert":
                for (Object[] item : queryResponse) {
                    response.add(new SrPnCert(item));
                }
                break;
            case "SrPnCertAudit":
                for (Object[] item : queryResponse) {
                    response.add(new SrPnCertAudit(item));
                }
                break;
            case "SrPnCertAuditExt":
                for (Object[] item : queryResponse) {
                    response.add(new SrPnCertAuditExt(item));
                }
                break;
            case "SrGrpToAttach":
                for (Object[] item : queryResponse) {
                    response.add(new SrGrpToAttach(item));
                }
                break;
            case "GVendorSurvey":
                for (Object[] item : queryResponse) {
                    response.add(new GVendorSurvey(item));
                }
                break;
            case "GVendorSurveyHist":
                for (Object[] item : queryResponse) {
                    response.add(new GVendorSurveyHist(item));
                }
                break;
            default:
                return new ArrayList<>();
        }
        return response;
    }


    private void createGVendorsMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<GVendor> gVendorList = queryList(connectionSettings, sql, GVendor.class);
        for(GVendor vendor: gVendorList){
            Pair<Long, String> pair = new Pair<>(vendor.getAttachmentGrp(), vendor.getBusinessUnit());
            gVendorMap.put(pair, vendor);
            gVendorPkMap.put(vendor.getGVendorPk(), vendor);
        }
    }

    private void createGVendorHistMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<GVendorHist> gVendorHistList = queryList(connectionSettings, sql, GVendorHist.class);
        for(GVendorHist vendorHist: gVendorHistList){
            Pair<Long, String> pair = new Pair<>(vendorHist.getAttachmentGrp(), vendorHist.getBusinessUnit());
            List<GVendorHist> vendorHistList = gVendorHistMap.getOrDefault(pair, new ArrayList<>());
            vendorHistList.add(vendorHist);
            gVendorHistMap.put(pair, vendorHistList);
        }
    }

    private void createSrPnCertMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<SrPnCert> srPnCertList = queryList(connectionSettings, sql, SrPnCert.class);
        for(SrPnCert srPnCert: srPnCertList){
            Pair<Long, String> pair = new Pair<>(srPnCert.getPnCertAttachmentGrp(), srPnCert.getBusinessUnit());
            srPnCertMap.put(pair, srPnCert);
            srPnCertPkMap.put(srPnCert.getSrPnCertPk(), srPnCert);
        }
    }


    private void createSrPnCertAuditMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<SrPnCertAudit> srPnCertAuditList = queryList(connectionSettings, sql, SrPnCertAudit.class);
        for(SrPnCertAudit srPnCertAudit: srPnCertAuditList){
            Pair<Long, String> pair = new Pair<>(srPnCertAudit.getPnCertAttachmentGrp(), srPnCertAudit.getBusinessUnit());
            List<SrPnCertAudit> pnCertAuditList = srPnCertAuditMap.getOrDefault(pair, new ArrayList<>());
            pnCertAuditList.add(srPnCertAudit);
            srPnCertAuditMap.put(pair, pnCertAuditList);
        }
    }

    private void createSrPnCertAndAuditExtMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<SrPnCertAuditExt> srPnCertAuditExtList = queryList(connectionSettings, sql, SrPnCertAuditExt.class);
        for(SrPnCertAuditExt srPnCertAuditExt: srPnCertAuditExtList){
            srPnCertAndAuditMap.put(srPnCertAuditExt.getSrPnCertAuditPk(), srPnCertAuditExt);
        }
    }

    private void createGVendorsSurveyMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<GVendorSurvey> gVendorSurveyList = queryList(connectionSettings, sql, GVendorSurvey.class);
        for(GVendorSurvey survey: gVendorSurveyList){
            Pair<Long, String> pair = new Pair<>(survey.getAttachmentGrp(), survey.getBusinessUnit());
            gSurveyMap.put(pair, survey);
            gSurveyPkMap.put(survey.getGVendorSurveyPk(), survey);
        }
    }

    private void createGVendorSurveyHistMap(ConnectionSettings connectionSettings, String sql) throws Exception {
        List<GVendorSurveyHist> gVendorSurveyHistList = queryList(connectionSettings, sql, GVendorSurveyHist.class);
        for(GVendorSurveyHist surveyHist: gVendorSurveyHistList){
            Pair<Long, String> pair = new Pair<>(surveyHist.getAttachmentGrp(), surveyHist.getBusinessUnit());
            List<GVendorSurveyHist> surveyHistList = gSurveyHistMap.getOrDefault(pair, new ArrayList<>());
            surveyHistList.add(surveyHist);
            gSurveyHistMap.put(pair, surveyHistList);
        }
    }

    private StringBuilder selectQueryForGVendor() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT G_VENDOR_PK, V_NUMBER, V_NAME, V_STATUS, V_LAST_REC, V_BUSS_CODE, V_LABOR_TYPE, V_QUALITY_RATE, V_DELIVER_RATE, V_PRICE_RATE, \n");
        sql.append(" V_OTHER_RATE, V_OVERALL, V_OVERALL3, V_OVERALL12, V_QUALITY, V_QUALITY3, V_QUALITY12, V_PERCENT_GOAL, V_NUMBER_GOAL, V_TYPE, \n");
        sql.append(" SUPPLIER_MTSN, DOCK_DATE, R_STATUS, RATEMONTH, RATEYEAR, V_BUSS_TYPE, ACTIVITY, V_OVERALL6, V_QUALITY6, BUSINESS_UNIT, ATTACHMENT_GRP, \n");
        sql.append(" SR_CATEGORY, PO_YR_TO_DATE_AMT, PYMNT_YR_TO_DATE_AMT, PREVS_YR_PO_TOTAL_AMT, SUPPLIER_STATUS, APPLIES_TO_FRACAS, PARENT_V_NUMBER, \n");
        sql.append(" ISSUING_AGENCY_CODE, ENTERPRISE_IDENTIFIER, FROM_HOST, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, DATE_LAST_LOGIN, \n");
        sql.append(" TOOL_MFG_ONLY, SUBTIER_TYPE, RI_ACTIVITY, PO_ACTIVITY, NC_ACTIVITY \n");
        sql.append(" FROM G_VENDOR \n");
        sql.append(" WHERE ATTACHMENT_GRP > 0 \n");
        return sql;
    }

    private StringBuilder selectQueryForGVendorHist() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT G_VENDOR_HIST_PK, G_VENDOR_PK, SUPPLIER_REVISION, WHO_MODIFIED, DATE_MODIFIED, V_NUMBER, V_NAME, V_STATUS, V_LAST_REC, V_BUSS_CODE, V_LABOR_TYPE, V_QUALITY_RATE, V_DELIVER_RATE, V_PRICE_RATE, \n");
        sql.append(" V_OTHER_RATE, V_OVERALL, V_OVERALL3, V_OVERALL12, V_QUALITY, V_QUALITY3, V_QUALITY12, V_PERCENT_GOAL, V_NUMBER_GOAL, V_TYPE, \n");
        sql.append(" SUPPLIER_MTSN, DOCK_DATE, R_STATUS, RATEMONTH, RATEYEAR, V_BUSS_TYPE, ACTIVITY, V_OVERALL6, V_QUALITY6, BUSINESS_UNIT, ATTACHMENT_GRP, \n");
        sql.append(" SR_CATEGORY, PO_YR_TO_DATE_AMT, PYMNT_YR_TO_DATE_AMT, PREVS_YR_PO_TOTAL_AMT, SUPPLIER_STATUS, APPLIES_TO_FRACAS, PARENT_V_NUMBER, \n");
        sql.append(" ISSUING_AGENCY_CODE, ENTERPRISE_IDENTIFIER, FROM_HOST, HOST_MRP_TYPE, HOST_ORGANIZATION, HOST_LAST_IMPORT_DATE, DATE_LAST_LOGIN, \n");
        sql.append(" TOOL_MFG_ONLY, SUBTIER_TYPE, RI_ACTIVITY, PO_ACTIVITY, NC_ACTIVITY \n");
        sql.append(" FROM G_VENDOR_HIST \n");
        sql.append(" WHERE ATTACHMENT_GRP > 0 ORDER BY G_VENDOR_HIST_PK \n");
        return sql;
    }

    private StringBuilder selectQueryForSrPnCert() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SR_PN_CERT_PK, SUPPLIER_NUMBER, PART_NUMBER, CERTIFICATION_FLAG, LOGIN_ID, CHANGE_DATE, BUSINESS_UNIT, SITE_CODE, PN_CERT_MTSN, \n");
        sql.append(" PN_CERT_ATTACHMENT_GRP, PN_CERT_REV_CODE, SKIP_LOT_APPROVED, MFG_PART_NUMBER, HOST_ORGANIZATION \n");
        sql.append(" FROM SR_PN_CERT \n");
        sql.append(" WHERE PN_CERT_ATTACHMENT_GRP > 0 \n");
        return sql;
    }

    private StringBuilder selectQueryForSrPnCertAudit() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SR_PN_CERT_AUDIT_PK, SUPPLIER_NUMBER, PART_NUMBER, CERTIFICATION_FLAG, LOGIN_ID, CHANGE_DATE, BUSINESS_UNIT, SITE_CODE, PN_CERT_MTSN, \n");
        sql.append(" PN_CERT_ATTACHMENT_GRP, RECORD_STATUS, PN_CERT_REV_CODE, SKIP_LOT_APPROVED, MFG_PART_NUMBER, HOST_ORGANIZATION \n");
        sql.append(" FROM SR_PN_CERT_AUDIT \n");
        sql.append(" WHERE PN_CERT_ATTACHMENT_GRP > 0 ORDER BY SR_PN_CERT_AUDIT_PK \n");
        return sql;
    }

    private StringBuilder selectQueryForSrPnCertAuditExt() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SR_PN_CERT_AUDIT_PK, SR_PN_CERT_PK, SUPPLIER_REVISION \n");
        sql.append(" FROM SR_PN_CERT_AUDIT_EXT \n");
        return sql;
    }

    private StringBuilder selectQueryForGVendorSurvey() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SUPPLIER, SITE_CODE, BUSINESS_UNIT, SURVEY_LAST, SURVEY_NEXT, SURVEY_TYPE, SURVEY_REQ, SURVEY_BY, \n");
        sql.append(" S_FOLLOW_DUE, S_FOLLOW_DONE, APP_CLASS, CERTIFICATION_FLAG, AMSN, PCNT_MAX_WEIGHTED, PCNT_PASSED, \n");
        sql.append(" SURVEY_MTSN, ATTACHMENT_GRP, SKIP_LOT_USE_SUPPLIER, G_VENDOR_SURVEY_PK \n");
        sql.append(" FROM G_VENDOR_SURVEY \n");
        sql.append(" WHERE ATTACHMENT_GRP > 0 \n");
        return sql;
    }

    private StringBuilder selectQueryForGVendorSurveyHist() {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT SUPPLIER, SITE_CODE, BUSINESS_UNIT, SURVEY_LAST, SURVEY_NEXT, SURVEY_TYPE, SURVEY_REQ, SURVEY_BY, \n");
        sql.append(" S_FOLLOW_DUE, S_FOLLOW_DONE, APP_CLASS, CERTIFICATION_FLAG, AMSN, PCNT_MAX_WEIGHTED, PCNT_PASSED, SURVEY_MTSN, \n");
        sql.append(" ATTACHMENT_GRP, SKIP_LOT_USE_SUPPLIER, R_STATUS, SUPPLIER_REVISION, G_VENDOR_SURVEY_PK, G_VENDOR_SURVEY_HIST_PK \n");
        sql.append(" FROM G_VENDOR_SURVEY_HIST \n");
        sql.append(" WHERE ATTACHMENT_GRP > 0 ORDER BY G_VENDOR_SURVEY_HIST_PK \n");
        return sql;
    }


    private void updateGVendorRecord(GVendor gVendor) throws Exception {
        StringBuilder sql = new StringBuilder();
        sql.append("UPDATE G_VENDOR SET ATTACHMENT_GRP = :attachmentGrp WHERE G_VENDOR_PK = :gVendorPk");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("attachmentGrp", gVendor.getAttachmentGrp());
        query.setParameter("gVendorPk", gVendor.getGVendorPk());
        query.executeUpdate();
    }

    private void updateGVendorHistRecord(GVendorHist gVendorHist) throws Exception {
        StringBuilder sql = new StringBuilder();
        sql.append("UPDATE G_VENDOR_HIST SET ATTACHMENT_GRP = :attachmentGrp WHERE G_VENDOR_HIST_PK = :gVendorHistPk");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("attachmentGrp", gVendorHist.getAttachmentGrp());
        query.setParameter("gVendorHistPk", gVendorHist.getGVendorHistPk());
        query.executeUpdate();
    }

    private void updateSrPnCertRecord(SrPnCert srPnCert) throws Exception {
        StringBuilder sql = new StringBuilder();
        sql.append("UPDATE SR_PN_CERT SET PN_CERT_ATTACHMENT_GRP = :pnCertAttachmentGrp WHERE SR_PN_CERT_PK = :srPnCertPk");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("pnCertAttachmentGrp", srPnCert.getPnCertAttachmentGrp());
        query.setParameter("srPnCertPk", srPnCert.getSrPnCertPk());
        query.executeUpdate();
    }


    private void updateSrPnCertAuditRecord(SrPnCertAudit srPnCertAudit) throws Exception {
        StringBuilder sql = new StringBuilder();
        sql.append("UPDATE SR_PN_CERT_AUDIT SET PN_CERT_ATTACHMENT_GRP = :pnCertAttachmentGrp WHERE SR_PN_CERT_AUDIT_PK = :srPnCertAuditPk");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("pnCertAttachmentGrp", srPnCertAudit.getPnCertAttachmentGrp());
        query.setParameter("srPnCertAuditPk", srPnCertAudit.getSrPnCertAuditPk());
        query.executeUpdate();
    }

    private void updateGVendorSurveyRecord(GVendorSurvey survey) throws Exception {
        StringBuilder sql = new StringBuilder();
        sql.append("UPDATE G_VENDOR_SURVEY SET ATTACHMENT_GRP = :attachmentGrp WHERE G_VENDOR_SURVEY_PK = :gVendorSurveyPk");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("attachmentGrp", survey.getAttachmentGrp());
        query.setParameter("gVendorSurveyPk", survey.getGVendorSurveyPk());
        query.executeUpdate();
    }

    private void updateGVendorSurveyHistRecord(GVendorSurveyHist surveyHist) throws Exception {
        StringBuilder sql = new StringBuilder();
        sql.append("UPDATE G_VENDOR_SURVEY_HIST SET ATTACHMENT_GRP = :attachmentGrp WHERE G_VENDOR_SURVEY_HIST_PK = :gVendorSurveyHistPk");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("attachmentGrp", surveyHist.getAttachmentGrp());
        query.setParameter("gVendorSurveyHistPk", surveyHist.getGVendorSurveyHistPk());
        query.executeUpdate();
    }

    private void clearProcessedBatchCollection() {
        attachmentBytesMap.clear();
        srGrpToAttachUpdateList.clear();
        srCritAttachUpdateList.clear();
        gVendorUpdateList.clear();
        gVendorHistUpdateList.clear();
        srPnCertUpdateList.clear();
        srPnCertAuditUpdateList.clear();
        gSurveyUpdateList.clear();
        gSurveyHistUpdateList.clear();
        // NEW TRACKING APPROACH - Clear tracking list after each batch
        currentBatchForTracking.clear();
    }
}
