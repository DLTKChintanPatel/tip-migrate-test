// LINT_TAG 9AC335C5D8FD5602A22EAD0DC5A1EDBB227B24571D2E4142AEAF09A1C9E921F
package com.tiptech.convertriresult.main;

import com.tiptech.dbupdaterapplication.MainMenu;
import com.tiptech.tipqadatamodel.domain.GCritAttach;
import com.tiptech.tipqadatamodel.domain.GGrpToAttach;
import com.tiptech.tipqadatamodel.domain.RiCritAttach;
import com.tiptech.tipqadatamodel.domain.RiGrpToAttach;
import com.tiptech.tipqadatamodel.domain.RiRecord;
import com.tiptech.tipqadatamodel.domain.RiResult;
import com.tiptech.tipqadatamodel.domain.RiResultAudit;
import com.tiptech.tipqadatamodel.domain.RiSrcResult;
import com.tiptech.tipqadatamodel.domain.RiSrcResultAudit;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.dbupdaterapplication.ConnectionSettings;
import com.tiptech.dbupdaterapplication.DatabaseConnection;
import com.tiptech.dbupdaterapplication.Log;
import org.apache.commons.lang3.tuple.ImmutablePair;
import org.apache.commons.lang3.tuple.Pair;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.cfg.Configuration;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;

import static java.util.Objects.isNull;

public class ConvertRiResult {
    private String dbType;
    private SessionFactory sessionFactory;
    private Session session;

    // This code calls everything related to RI Result attachment conversion.
    public void convertRiResult(ConnectionSettings connectionSettings) throws Exception {
        dbType = connectionSettings.getDatabaseType();
        // Get the session factory for the connection.
        sessionFactory = getSessionFactoryForConfiguration(connectionSettings);
        session = sessionFactory.openSession();
        session.beginTransaction();

        // Check whether RI Result attachments have already been converted successfully.
        if(!checkUpdate(dbType)) {
//            Log.appendLog("ConvertRiResult has already been run for this database");
            session.getTransaction().commit();
            session.close();
            sessionFactory.close();
            return;
        }

        // Get a start date for the RI Result attachments we will convert, based upon the contents of the SQL_UPDATE table.
        Date startDate = getStartDate(dbType);

        // Set the state of the progress bar indicating we are doing something, without actually having any idea of how
        // long it will take.
        MainMenu.initiateIndeterminateProgressBar("Updating RI Result attachments");
        Log.appendLog("Updating RI Result attachments");
//        Log.appendLog("Start Date: " + startDate);

        // Get all the Business Units that have DM Templates enabled.
        List<String> businessUnits = getBusinessUnits();

        // Get all the RI Records with a date modified at or after the start date.
        List<RiRecord> riRecords = getRiRecords(startDate);
        Map<Pair<Long, String>, RiRecord> riRecordMap = new HashMap();
        for(RiRecord riRecord : riRecords) {
            riRecordMap.put(new ImmutablePair<>(riRecord.getRisn(), riRecord.getBusinessUnit()), riRecord);
        }

        // Get all the RI Results for RI Records with a Date Modified at or after the start date which have Business
        // Units for which DM Templates are enabled.
        List<RiResult> riResults = getRiResults(startDate, businessUnits);

        // Get all the RI Src Results for RI Records with a Date Modified at or after the start date which have
        // Business Units for which DM Templates are enabled.
        List<RiSrcResult> riSrcResults = getRiSrcResults(startDate, businessUnits);

        // Set the progress bar to start from zero with a maximum of the total number of RI Results and RI Src Results.
        MainMenu.initiateProgressBar(riResults.size() + riSrcResults.size());

        // Commit our transaction, because we will be starting a new transaction shortly.
        session.getTransaction().commit();

        // Loop through all the RI Results to convert their result attachments.
        for(RiResult riResult : riResults) {
            // Start a transaction for converting the result attachments of a single RI Result.
            session.beginTransaction();

            // Get the RI Record corresponding to the RI Result.
            RiRecord riRecord = riRecordMap.get(new ImmutablePair<>(riResult.getRisn(), riResult.getBusinessUnit()));

            // If the RI Record exists, convert the result attachments of the RI Result.
            if(!isNull(riRecord)) {
                convertSingleRiResult(riRecord, riResult);
            }

            // Commit the conversion of the result attachments of the RI Result.
            session.getTransaction().commit();

            // Advance the progress bar by one unit.
            MainMenu.addToProgressBar(1);
        }

        // Loop through all the RI Src Results to convert their result attachments.
        for(RiSrcResult riSrcResult : riSrcResults) {
            // Start a transaction for converting the result attachments of a single RI Src Result.
            session.beginTransaction();

            // Get the RI Record corresponding to the RI Src Result.
            RiRecord riRecord = riRecordMap.get(new ImmutablePair<>(riSrcResult.getSrcsn(), riSrcResult.getBusinessUnit()));

            // If the RI Record exists, convert the result attachments of the RI Src Result.
            if(!isNull(riRecord)) {
                convertSingleRiSrcResult(riRecord, riSrcResult);
            }

            // Commit the conversion of the result attachments of the RI Result.
            session.getTransaction().commit();

            // Advance the progress bar by one unit.
            MainMenu.addToProgressBar(1);
        }


        // Start a new transaction for setting the database as having had RI Result attachments converted and commit it.
        session.beginTransaction();
        setUpdated(dbType);
        session.getTransaction().commit();

        // Clean up by closing the session and the session factory.
        session.close();
        sessionFactory.close();
    }

    // Here we configure the database connection for RI Result attachment conversion.
    private SessionFactory getSessionFactoryForConfiguration(ConnectionSettings connectionSettings) {
        Properties prop = new Properties();
        String dialect = null;
        String driverClass = null;
        String connectionUrl = null;

        if ("oracle".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipOracleDialect";
            driverClass = "oracle.jdbc.driver.OracleDriver";
            connectionUrl = DatabaseConnection.getOracleConnectionUrlForConvertRiResult(connectionSettings);
        } else if ("mssql".equalsIgnoreCase(connectionSettings.getDatabaseType())) {
            dialect = "com.tiptech.tipqadatamodel.util.TipSqlServerDialect";
            driverClass = "com.microsoft.sqlserver.jdbc.SQLServerDriver";
            connectionUrl = DatabaseConnection.getMSSQLConnectionUrlForConvertRiResult(connectionSettings);
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", connectionSettings.getUserName());
        prop.setProperty("hibernate.connection.password", connectionSettings.getPassword());

        SessionFactory sessionFactoryHost = new Configuration()
                .addResource("hibernate.cfg.xml")
                .addProperties(prop)
                .configure()
                .buildSessionFactory();
        return sessionFactoryHost;
    }

    // Get the name of the SQL_UPDATE RI Result attachment conversion entry based on database type.
    public String getCheckUpdateFilename(String dbType) {
        String checkUpdateFilename = null;
        if ("oracle".equalsIgnoreCase(dbType)) {
            checkUpdateFilename = "o210604zz";
        } else if ("mssql".equalsIgnoreCase(dbType)) {
            checkUpdateFilename = "m210604zz";
        }
        return checkUpdateFilename;
    }

    // Check the database for whether RI Result attachment conversion has already taken place.
    public boolean checkUpdate(String dbType) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UPDATE_FILENAME FROM SQL_UPDATE WHERE UPDATE_FILENAME = :checkUpdateFilename AND 1 = 1");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("checkUpdateFilename", getCheckUpdateFilename(dbType));
        List<String> items = query.list();
        return items.isEmpty();
    }

    // Set the database to indicate that RI Result attachment conversion has taken place.
    public void setUpdated(String dbType) throws Exception {
        Date now = getDBCurrentDate();
        StringBuilder sql = new StringBuilder(1024);
        sql.append("INSERT INTO SQL_UPDATE (UPDATE_FILENAME, VERSION, STARTED, COMPLETED) \n");
        sql.append("VALUES (:checkUpdateFilename, '10.0.0.16', :now, :now)");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("checkUpdateFilename", getCheckUpdateFilename(dbType));
        query.setParameter("now", now);
        query.executeUpdate();
    }

    // Get the start date for converting RI Result attachments. Note that the database type is needed for determining
    // the earliest SQL_UPDATE entry to look for.
    public Date getStartDate(String dbType) throws Exception {
        String limitUpdate = null;

        // This indicates the very minimum SQL_UPDATE entry to provide a start date for RI Result attachment from. This
        // varies based on database type.
        if ("oracle".equalsIgnoreCase(dbType)) {
            limitUpdate = "o200325a";
        } else if ("mssql".equalsIgnoreCase(dbType)) {
            limitUpdate = "m200325a";
        }

        // Get all the SQL_UPDATE entries, ordered by UPDATE_FILENAME in descending order, so the most recent come first.
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UPDATE_FILENAME, VERSION, STARTED, COMPLETED FROM SQL_UPDATE ORDER BY UPDATE_FILENAME DESC");
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<Object[]> items = query.list();

        // Search for the earliest SQL_UPDATE entry at or after the minimum SQL_UPDATE entry.
        Date startDate = new SimpleDateFormat("yyyy-MM-dd").parse("2020-03-25");
        for(Object[] item : items) {
            String updateFilename = (String)item[0];
            Date started = (Date)item[2];
            Date completed = (Date)item[3];
            if(updateFilename.compareTo(limitUpdate) >= 0) {
                if(!isNull(completed)) {
                    startDate = completed;
                } else if(!isNull(started)) {
                    startDate = started;
                }
            }
        }
        return startDate;
    }

    // Get all Business Units for which DM Templates are enabled.
    public List<String> getBusinessUnits() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT BUSINESS_UNIT FROM G_BUSINESS_UNIT WHERE ATTACHMENT_OBTAIN_TEMPLATE = 'T'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        return query.list();
    }

    // Convert the result attachments of a single RI Result so they are all RI attachments.
    public void convertSingleRiResult(RiRecord riRecord, RiResult riResult) {
        // Get all the RI Result Audits for an RI Result record. This is necessary because RI Result Audits are how we
        // determine which attachments existed when the RI Result record was originally created versus which ones were
        // added later.
        List<RiResultAudit> riResultAudits = getRiResultAudits(riResult);
        if(!riResultAudits.isEmpty()) {
            // Get the first RI Result Audit and check whether it has result attachments.
            RiResultAudit first = riResultAudits.get(0);
            if (first.getResultAttachmentGrp() != 0) {
                // As the first RI Result Audit does have result attachments, we know that these were created from DM
                // Templates attached to the RI Criteria or Common Criteria, and thus we know that we can convert them.

//                Log.appendLog("Converting Receiver Number: " + riRecord.getReceiverNum() + " RISN: " + riResult.getRisn() + " Crit Code: " + riResult.getCritCode() + " Business Unit: " + riResult.getBusinessUnit());

                // Get the G_CRIT_ATTACH records for the first RI Result Audit, which we are going to convert.
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());

                // Get the last RI Result Audit, which we will need to check to see whether it A) has attachments and
                // B) has attachments that differ from those for the first RI Result Attachment.
                RiResultAudit last = riResultAudits.get(riResultAudits.size() - 1);

                // Get a new RI attachment group to put the G attachments into.
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());

                // Check whether the last RI Result Audit has result attachments, and whether they differ from those for
                // the first RI Result Audit. If this is true, we will need to query for these and create new RI_CRIT_ATTACH
                // records for them new attachment group we just created.
                if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    // Get the RI_CRIT_ATTACH records for the last RI Result Audit.
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
                    // Recreate the RI attachments to have the new attachment group.
                    for(RiCritAttach riCritAttach : riCritAttachs) {
                        long newAtSn = getNextId("RI_CRIT_ATTACH", "ATTACHMENT", first.getBusinessUnit());
                        RiCritAttach newRiCritAttach = new RiCritAttach();
                        String[] excluded = new String[]{"riCritAttachPk", "atSn", "atRev"};
                        BeanUtils.copyProperties(riCritAttach, newRiCritAttach, excluded);
                        newRiCritAttach.setAtSn(newAtSn);
                        newRiCritAttach.setAtRev(0L);
                        session.save(newRiCritAttach);
                        RiGrpToAttach newRiGrpToAttach = new RiGrpToAttach();
                        newRiGrpToAttach.setRStatus("A");
                        newRiGrpToAttach.setAtSn(newAtSn);
                        newRiGrpToAttach.setAtRev(0L);
                        newRiGrpToAttach.setAttachmentGrp(newAttachmentGrp);
                        newRiGrpToAttach.setBusinessUnit(first.getBusinessUnit());
                        session.save(newRiGrpToAttach);
                    }
                }

                // Convert the existing G attachments for the first RI Result Audit into new RI attachments using the
                // new attachment group we just created.
                for(GCritAttach gCritAttach : gCritAttachs) {
                    long newAtSn = getNextId("RI_CRIT_ATTACH", "ATTACHMENT", first.getBusinessUnit());
                    RiCritAttach newRiCritAttach = new RiCritAttach();
                    String[] excluded = new String[]{"gCritAttachPk", "atSn", "atRev"};
                    BeanUtils.copyProperties(gCritAttach, newRiCritAttach, excluded);
                    newRiCritAttach.setAtSn(newAtSn);
                    newRiCritAttach.setAtRev(0L);
                    session.save(newRiCritAttach);
                    RiGrpToAttach newRiGrpToAttach = new RiGrpToAttach();
                    newRiGrpToAttach.setRStatus("A");
                    newRiGrpToAttach.setAtSn(newAtSn);
                    newRiGrpToAttach.setAtRev(0L);
                    newRiGrpToAttach.setAttachmentGrp(newAttachmentGrp);
                    newRiGrpToAttach.setBusinessUnit(first.getBusinessUnit());
                    session.save(newRiGrpToAttach);
                }

                // Update the RI Result and RI Result Audit records to reflect the changes made, including increasing
                // the revision.
                riResult.setResultAttachmentGrp(newAttachmentGrp);
                riResult.setRevision(riResult.getRevision() + 1);
                // riResult.setRevisionDate(now);
                session.saveOrUpdate(riResult);
                RiResultAudit newRiResultAudit = new RiResultAudit();
                BeanUtils.copyProperties(riResult, newRiResultAudit);
                session.save(newRiResultAudit);
            } else {
//                Log.appendLog("Skipping Receiver Number: " + riRecord.getReceiverNum() + " RISN: " + riResult.getRisn() + " Crit Code: " + riResult.getCritCode() + " Business Unit: " + riResult.getBusinessUnit());
            }
        }
    }

    // Convert the result attachments of a single RI Src Result so they are all RI attachments.
    public void convertSingleRiSrcResult(RiRecord riRecord, RiSrcResult riSrcResult) {
        // Get all the RI Result Audits for an RI Src Result record. This is necessary because RI Result Audits are how
        // we determine which attachments existed when the RI Src Result record was originally created versus which ones
        // were added later.
        List<RiSrcResultAudit> riSrcResultAudits = getRiSrcResultAudits(riSrcResult);
        if(!riSrcResultAudits.isEmpty()) {
            // Get the first RI Src Result Audit and check whether it has result attachments.
            RiSrcResultAudit first = riSrcResultAudits.get(0);
            if (first.getResultAttachmentGrp() != 0) {
                // As the first RI Src Result Audit does have result attachments, we know that these were created from DM
                // Templates attached to the RI Criteria or Common Criteria, and thus we know that we can convert them.

//                Log.appendLog("Converting Source Number: " + riRecord.getReceiverNum() + " Source SN: " + riSrcResult.getSrcsn() + " Crit Code: " + riSrcResult.getCritCode() + " Business Unit: " + riSrcResult.getBusinessUnit());

                // Get the G_CRIT_ATTACH records for the first RI Src Result Audit, which we are going to convert.
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());

                // Get the last RI Src Result Audit, which we will need to check to see whether it A) has attachments and
                // B) has attachments that differ from those for the first RI Src Result Attachment.
                RiSrcResultAudit last = riSrcResultAudits.get(riSrcResultAudits.size() - 1);

                // Get a new RI attachment group to put the G attachments into.
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());

                // Check whether the last RI Src Result Audit has result attachments, and whether they differ from those
                // for the first RI Src Result Audit. If this is true, we will need to query for these and create new
                // RI_CRIT_ATTACH records for them new attachment group we just created.
                if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    // Get the RI_CRIT_ATTACH records for the last RI Src Result Audit.
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
                    // Recreate the RI attachments to have the new attachment group.
                    for(RiCritAttach riCritAttach : riCritAttachs) {
                        long newAtSn = getNextId("RI_CRIT_ATTACH", "ATTACHMENT", first.getBusinessUnit());
                        RiCritAttach newRiCritAttach = new RiCritAttach();
                        String[] excluded = new String[]{"riCritAttachPk", "atSn", "atRev"};
                        BeanUtils.copyProperties(riCritAttach, newRiCritAttach, excluded);
                        newRiCritAttach.setAtSn(newAtSn);
                        newRiCritAttach.setAtRev(0L);
                        session.save(newRiCritAttach);
                        RiGrpToAttach newRiGrpToAttach = new RiGrpToAttach();
                        newRiGrpToAttach.setRStatus("A");
                        newRiGrpToAttach.setAtSn(newAtSn);
                        newRiGrpToAttach.setAtRev(0L);
                        newRiGrpToAttach.setAttachmentGrp(newAttachmentGrp);
                        newRiGrpToAttach.setBusinessUnit(first.getBusinessUnit());
                        session.save(newRiGrpToAttach);
                    }
                }

                // Convert the existing G attachments for the first RI Src Result Audit into new RI attachments using the
                // new attachment group we just created.
                for(GCritAttach gCritAttach : gCritAttachs) {
                    long newAtSn = getNextId("RI_CRIT_ATTACH", "ATTACHMENT", first.getBusinessUnit());
                    RiCritAttach newRiCritAttach = new RiCritAttach();
                    String[] excluded = new String[]{"gCritAttachPk", "atSn", "atRev"};
                    BeanUtils.copyProperties(gCritAttach, newRiCritAttach, excluded);
                    newRiCritAttach.setAtSn(newAtSn);
                    newRiCritAttach.setAtRev(0L);
                    session.save(newRiCritAttach);
                    RiGrpToAttach newRiGrpToAttach = new RiGrpToAttach();
                    newRiGrpToAttach.setRStatus("A");
                    newRiGrpToAttach.setAtSn(newAtSn);
                    newRiGrpToAttach.setAtRev(0L);
                    newRiGrpToAttach.setAttachmentGrp(newAttachmentGrp);
                    newRiGrpToAttach.setBusinessUnit(first.getBusinessUnit());
                    session.save(newRiGrpToAttach);
                }

                // Update the RI Src Result and RI Src Result Audit records to reflect the changes made, including
                // increasing the revision.
                riSrcResult.setResultAttachmentGrp(newAttachmentGrp);
                riSrcResult.setRevision(riSrcResult.getRevision() + 1);
                // riSrcResult.setRevisionDate(now);
                session.saveOrUpdate(riSrcResult);
                RiSrcResultAudit newRiSrcResultAudit = new RiSrcResultAudit();
                BeanUtils.copyProperties(riSrcResult, newRiSrcResultAudit);
                session.save(newRiSrcResultAudit);
            } else {
//                Log.appendLog("Skipping Source Number: " + riRecord.getReceiverNum() + " Source SN: " + riSrcResult.getSrcsn() + " Crit Code: " + riSrcResult.getCritCode() + " Business Unit: " + riSrcResult.getBusinessUnit());
            }
        }
    }

    // Get the next ID for a given table name, field name, and Business Unit. Note that this must not use the main
    // session used for this RI Result converter.
    public long getNextId(String tableName, String fieldName, String businessUnit) {
        long nextId = 1;
        // Set up the stateless session and transaction.
        StatelessSession mySession = sessionFactory.openStatelessSession();
        Transaction tx = mySession.beginTransaction();

        // Note - do NOT change this code to use try-with-resource. This does not work!
        try {
            // Get the next ID for a given table name, field name, and Business Unit.
            StringBuilder sql = new StringBuilder(1024);
            sql.append("SELECT * FROM Z_NEXT_ID \n");
            sql.append("WHERE TABLE_NAME = :tableName \n");
            sql.append("AND FIELD_NAME = :fieldName \n");
            sql.append("AND BUSINESS_UNIT = :businessUnit");
            NativeQuery query = mySession.createNativeQuery(sql.toString());
            query.setParameter("tableName", tableName);
            query.setParameter("fieldName", fieldName);
            query.setParameter("businessUnit", businessUnit);
            query.addEntity(ZNextId.class);
            List<ZNextId> items = (List<ZNextId>)query.list();

            if (!items.isEmpty()) {
                // Increment the next ID and update the Z_NEXT_ID table.
                ZNextId zNextId = items.get(0);
                nextId = zNextId.getNextId() + 1;
                zNextId.setNextId(nextId);
                mySession.update(zNextId);
            } else {
                // If no entry exists, create a new one and return a next ID of 1; this normally should not happen.
                ZNextId zNextId = new ZNextId();
                zNextId.setNextId(1);
                zNextId.setTableName(tableName);
                zNextId.setFieldName(fieldName);
                zNextId.setBusinessUnit(businessUnit);
                session.save(zNextId);
                nextId = 1;
            }
            tx.commit();
        } catch(Throwable t) {
            // Roll back if an exception occurs
            tx.rollback();
            throw t;
        } finally {
            // Close the session for next ID's no matter what happens.
            mySession.close();
        }
        return nextId;
    }

    // Get the current date according to the database.
    public Date getDBCurrentDate() {
        String tsString = null;
        Date currentDate = null;
        try {
            StringBuilder sql = new StringBuilder(1024);
            if ("Oracle".equals(dbType)) {
                sql.append("SELECT TO_CHAR(systimestamp, 'YYYY-MM-DD HH24:MI:SS') FROM DUAL");
            } else {
                sql.append("SELECT CONVERT(VARCHAR(19), GETDATE(), 20)");
            }
            NativeQuery query = session.createNativeQuery(sql.toString());

            tsString = (String) query.uniqueResult();

        } catch (Throwable th) {
            th.printStackTrace();
        } finally {
            Timestamp ts = Timestamp.valueOf(tsString);
            currentDate = new Date(ts.getTime());
        }
        return currentDate;
    }

    // Get all the RI Records with a Date Modified at or after the specified start date.
    private List<RiRecord> getRiRecords(Date startDate) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiRecord> criteria = builder.createQuery(RiRecord.class);
        Root<RiRecord> root = criteria.from(RiRecord.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.greaterThanOrEqualTo(root.get("dateModified"), startDate));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiRecord> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the RI Results for an RI Record with a Date Modified at or after the specified start date which are for
    // one of the specified Business Units.
    private List<RiResult> getRiResults(Date startDate, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResult> criteria = builder.createQuery(RiResult.class);
        Root<RiRecord> riRecordRoot = criteria.from(RiRecord.class);
        Root<RiResult> riResultRoot = criteria.from(RiResult.class);
        List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.equal(riResultRoot.get("risn"), riRecordRoot.get("risn")));
        predicates.add(builder.greaterThanOrEqualTo(riRecordRoot.get("dateModified"), startDate));
        predicates.add(builder.notEqual(riRecordRoot.get("inspOrigin"), "S"));
        predicates.add(builder.in(riRecordRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(riResultRoot.get("businessUnit"), riRecordRoot.get("businessUnit")));
        criteria.select(riResultRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiResult> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the RI Result Audits for a given RI Result object.
    private List<RiResultAudit> getRiResultAudits(RiResult riResult) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResultAudit> criteria = builder.createQuery(RiResultAudit.class);
        Root<RiResultAudit> root = criteria.from(RiResultAudit.class);
        List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("riResultPk"), riResult.getRiResultPk()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).orderBy(builder.asc(root.get("revision")));
        List<RiResultAudit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the RI Src Results for an RI Record with a Date Modified at or after the specified start date which are
    // for one of the specified Business Units.
    private List<RiSrcResult> getRiSrcResults(Date startDate, List<String> businessUnits) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSrcResult> criteria = builder.createQuery(RiSrcResult.class);
        Root<RiRecord> riRecordRoot = criteria.from(RiRecord.class);
        Root<RiSrcResult> riSrcResultRoot = criteria.from(RiSrcResult.class);
        List<Predicate> predicates = new ArrayList<>(5);
        predicates.add(builder.equal(riSrcResultRoot.get("srcsn"), riRecordRoot.get("risn")));
        predicates.add(builder.greaterThanOrEqualTo(riRecordRoot.get("dateModified"), startDate));
        predicates.add(builder.equal(riRecordRoot.get("inspOrigin"), "S"));
        predicates.add(builder.in(riRecordRoot.get("businessUnit")).value(businessUnits));
        predicates.add(builder.equal(riSrcResultRoot.get("businessUnit"), riRecordRoot.get("businessUnit")));
        criteria.select(riSrcResultRoot).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiSrcResult> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the RI Src Result Audits for a given RI Result object.
    private List<RiSrcResultAudit> getRiSrcResultAudits(RiSrcResult riSrcResult) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSrcResultAudit> criteria = builder.createQuery(RiSrcResultAudit.class);
        Root<RiSrcResultAudit> root = criteria.from(RiSrcResultAudit.class);
        List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("riSrcResultPk"), riSrcResult.getRiSrcResultPk()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).orderBy(builder.asc(root.get("revision")));
        List<RiSrcResultAudit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the G_CRIT_ATTACH records for a given attachment group and a given Business Unit.
    private List<GCritAttach> getGCritAttachs(long attachmentGrp, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCritAttach> criteria = builder.createQuery(GCritAttach.class);
        Root<GGrpToAttach> rootGrp = criteria.from(GGrpToAttach.class);
        Root<GCritAttach> rootCrit = criteria.from(GCritAttach.class);
        List<Predicate> predicates = new ArrayList<>(6);
        predicates.add(builder.equal(rootGrp.get("attachmentGrp"), attachmentGrp));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(rootGrp.get("RStatus"), "A"));
        predicates.add(builder.equal(rootGrp.get("atSn"), rootCrit.get("atSn")));
        predicates.add(builder.equal(rootGrp.get("atRev"), rootCrit.get("atRev")));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), rootCrit.get("businessUnit")));
        criteria.select(rootCrit).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GCritAttach> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the RI_CRIT_ATTACH records for a given attachment group and a given Business Unit.
    private List<RiCritAttach> getRiCritAttachs(long attachmentGrp, String businessUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCritAttach> criteria = builder.createQuery(RiCritAttach.class);
        Root<RiGrpToAttach> rootGrp = criteria.from(RiGrpToAttach.class);
        Root<RiCritAttach> rootCrit = criteria.from(RiCritAttach.class);
        List<Predicate> predicates = new ArrayList<>(6);
        predicates.add(builder.equal(rootGrp.get("attachmentGrp"), attachmentGrp));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(rootGrp.get("RStatus"), "A"));
        predicates.add(builder.equal(rootGrp.get("atSn"), rootCrit.get("atSn")));
        predicates.add(builder.equal(rootGrp.get("atRev"), rootCrit.get("atRev")));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), rootCrit.get("businessUnit")));
        criteria.select(rootCrit).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCritAttach> response = session.createQuery(criteria).getResultList();
        return response;
    }
}
