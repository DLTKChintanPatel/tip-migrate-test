// LINT_TAG E897C4585835E4C54F3B9722D0CB52799D8CD8488483D347210603F2889D44E5
package com.tiptech.convertriresult.main;

import com.tiptech.convertriresult.util.RiResultIdent;
import com.tiptech.convertriresult.util.RiSrcResultIdent;
import com.tiptech.dbupdaterapplication.MainMenu;
import com.tiptech.tipqadatamodel.domain.GCritAttach;
import com.tiptech.tipqadatamodel.domain.GGrpToAttach;
import com.tiptech.tipqadatamodel.domain.RiCritAttach;
import com.tiptech.tipqadatamodel.domain.RiGrpToAttach;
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
import org.hibernate.boot.MetadataSources;
import org.hibernate.boot.registry.StandardServiceRegistry;
import org.hibernate.boot.registry.StandardServiceRegistryBuilder;
import org.hibernate.cfg.Configuration;
import org.hibernate.query.NativeQuery;
import org.springframework.beans.BeanUtils;

import jakarta.persistence.criteria.CriteriaBuilder;
import jakarta.persistence.criteria.CriteriaQuery;
import jakarta.persistence.criteria.Predicate;
import jakarta.persistence.criteria.Root;
import java.sql.Connection;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Properties;
import java.util.stream.Collectors;

import static java.util.Objects.isNull;

public class ConvertRiResult {
    // Size of block of RI Results or RI Src Results to process at one time
    private static final int PART_SIZE = 500;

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

        // Get all the RI Results for RI Records with a Date Modified at or after the start date which have Business
        // Units for which DM Templates are enabled.
        List<RiResultIdent> riResults = getRiResultInfo(startDate, businessUnits);

        // Get all the RI Src Results for RI Records with a Date Modified at or after the start date which have
        // Business Units for which DM Templates are enabled.
        List<RiSrcResultIdent> riSrcResults = getRiSrcResultInfo(startDate, businessUnits);

        // Set the progress bar to start from zero with a maximum of the total number of RI Results and RI Src Results.
        MainMenu.initiateProgressBar(riResults.size() + riSrcResults.size());

        // Commit our transaction, because we will be starting a new transaction shortly.
        session.getTransaction().commit();

        // Construct a map by business unit for all RiResultIdent objects
        Map<String, List<RiResultIdent>> riResultMap = new HashMap<>();
        for(RiResultIdent ident : riResults) {
            List<RiResultIdent> identList = riResultMap.get(ident.getBusinessUnit());
            if(!isNull(identList)) {
                identList.add(ident);
            } else {
                identList = new ArrayList<>();
                identList.add(ident);
                riResultMap.put(ident.getBusinessUnit(), identList);
            }
        }

        // Construct a map by business unit for all RiSrcResultIdent objects
        Map<String, List<RiSrcResultIdent>> riSrcResultMap = new HashMap<>();
        for(RiSrcResultIdent ident : riSrcResults) {
            List<RiSrcResultIdent> identList = riSrcResultMap.get(ident.getBusinessUnit());
            if(!isNull(identList)) {
                identList.add(ident);
            } else {
                identList = new ArrayList<>();
                identList.add(ident);
                riSrcResultMap.put(ident.getBusinessUnit(), identList);
            }
        }

        // Loop through each Business Unit to convert their RI Results' result attachments
        for(Map.Entry<String, List<RiResultIdent>> entry : riResultMap.entrySet()) {
            List<RiResultIdent> idents = entry.getValue();
            for(int i = 0; i < idents.size(); i += PART_SIZE) {
                // Get a sublist of size PART_SIZE (unless not enough RI Results are available) to process
                int endIndex = i + PART_SIZE;
                if (endIndex > idents.size()) {
                    endIndex = idents.size();
                }
                List<RiResultIdent> part = idents.subList(i, endIndex);

                // Process the sublist
                processRiResults(part, entry.getKey());

                // Advance the progress bar
                MainMenu.addToProgressBar(endIndex - i);
            }
        }

        // Loop through each Business Unit to convert their RI Src Results' result attachments
        for(Map.Entry<String, List<RiSrcResultIdent>> entry : riSrcResultMap.entrySet()) {
            List<RiSrcResultIdent> idents = entry.getValue();
            for(int i = 0; i < idents.size(); i += PART_SIZE) {
                // Get a sublist of size PART_SIZE (unless not enough RI Src Results are available) to process
                int endIndex = i + PART_SIZE;
                if (endIndex > idents.size()) {
                    endIndex = idents.size();
                }
                List<RiSrcResultIdent> part = idents.subList(i, endIndex);

                // Process the sublist
                processRiSrcResults(part, entry.getKey());

                // Advance the progress bar
                MainMenu.addToProgressBar(endIndex - i);
            }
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
            connectionUrl = DatabaseConnection.getMSSQLConnectionUrlForExternalUpdates(connectionSettings);
        } else {
            throw new IllegalArgumentException("dbType must be Oracle or MSSQL");
        }
        prop.setProperty("hibernate.dialect", dialect);
        prop.setProperty("hibernate.connection.driver_class", driverClass);
        prop.setProperty("hibernate.connection.url", connectionUrl);
        prop.setProperty("hibernate.connection.username", connectionSettings.getUserName());
        prop.setProperty("hibernate.connection.password", connectionSettings.getPassword());

        System.setProperty("com.sun.xml.bind.v2.bytecode.ClassTailor.noOptimize", "true");

        prop.setProperty("hibernate.connection.isolation", String.valueOf(Connection.TRANSACTION_READ_COMMITTED));

        StandardServiceRegistry registry = new StandardServiceRegistryBuilder()
                .configure("hibernate.cfg.xml").applySettings(prop) // configures settings from hibernate.cfg.xml
                .build();
        SessionFactory sessionFactoryHost = new MetadataSources( registry ).buildMetadata().buildSessionFactory();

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

    // Get all relevant RI Result information after a starting date
    public List<RiResultIdent> getRiResultInfo(Date startDate, List<String> businessUnits) {
        if (businessUnits.isEmpty()) {
            return new ArrayList<>();
        }
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.RISN, A.BUSINESS_UNIT, A.RI_RESULT_PK \n");
        sql.append("FROM RI_RESULT A \n");
        sql.append("INNER JOIN RI_RECORD B \n");
        sql.append("ON A.RISN = B.RISN AND A.BUSINESS_UNIT = B.BUSINESS_UNIT \n");
        sql.append("WHERE B.DATE_MODIFIED >= :startDate \n");
        sql.append("AND B.BUSINESS_UNIT IN (:businessUnits) \n");
        sql.append("AND B.R_STATUS = 'A' \n");
        sql.append("AND B.INSP_ORIGIN <> 'S'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("startDate", startDate);
        query.setParameterList("businessUnits", businessUnits);
        List<Object[]> results = query.list();
        List<RiResultIdent> response = new ArrayList<>();
        for(Object[] result : results) {
            response.add(new RiResultIdent(((Number)result[0]).longValue(), (String)result[1],
                    ((Number)result[2]).longValue()));
        }
        return response;
    }

    // Get all relevant RI Result information after a starting date
    public List<RiSrcResultIdent> getRiSrcResultInfo(Date startDate, List<String> businessUnits) {
        if (businessUnits.isEmpty()) {
            return new ArrayList<>();
        }
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT A.SRCSN, A.BUSINESS_UNIT, A.RI_SRC_RESULT_PK \n");
        sql.append("FROM RI_SRC_RESULT A \n");
        sql.append("INNER JOIN RI_RECORD B \n");
        sql.append("ON A.SRCSN = B.RISN AND A.BUSINESS_UNIT = B.BUSINESS_UNIT \n");
        sql.append("WHERE B.DATE_MODIFIED >= :startDate \n");
        sql.append("AND B.BUSINESS_UNIT IN (:businessUnits) \n");
        sql.append("AND B.R_STATUS = 'A' \n");
        sql.append("AND B.INSP_ORIGIN = 'S'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("startDate", startDate);
        query.setParameterList("businessUnits", businessUnits);
        List<Object[]> results = query.list();
        List<RiSrcResultIdent> response = new ArrayList<>();
        for(Object[] result : results) {
            response.add(new RiSrcResultIdent(((Number)result[0]).longValue(), (String)result[1],
                    ((Number)result[2]).longValue()));
        }
        return response;
    }

    // Process RI Results for a part of the RI Result list for a given Business Unit.
    public void processRiResults(List<RiResultIdent> idents, String businessUnit) {
        // Start a transaction for processing a part of the RI Results for a given Business Unit.
        session.beginTransaction();

        // Get all the RI Result Audits, sorted by revision from lowest to highest, for the given RI Results.
        List<RiResultAudit> riResultAudits = getRiResultAudits(idents, businessUnit);

        // Create a map of RI Result Audits by risn and critSn.
        Map<Pair<Long, Long>, List<RiResultAudit>> riResultAuditMap = new HashMap<>();
        for(RiResultAudit audit : riResultAudits) {
            List<RiResultAudit> audits = riResultAuditMap.get(new ImmutablePair<>(audit.getRisn(), audit.getCritSn()));
            if(!isNull(audits)) {
                audits.add(audit);
            } else {
                audits = new ArrayList<>();
                audits.add(audit);
                riResultAuditMap.put(new ImmutablePair<>(audit.getRisn(), audit.getCritSn()), audits);
            }
        }

        // Iterate over the RI Result Audit map and process each list of RI Result Audit list.
        for(List<RiResultAudit> audits : riResultAuditMap.values()) {
            processSingleRiResult(audits, idents);
        }

        // Commit the conversion for processing a part of the RI Results for a given Business Unit.
        session.getTransaction().commit();
    }

    // Process RI Src Results for a part of the RI Src Result list for a given Business Unit.
    public void processRiSrcResults(List<RiSrcResultIdent> idents, String businessUnit) {
        // Start a transaction for processing a part of the RI Results for a given Business Unit.
        session.beginTransaction();

        // Get all the RI Src Result Audits, sorted by revision from lowest to highest, for the given RI Src Results.
        List<RiSrcResultAudit> riSrcResultAudits = getRiSrcResultAudits(idents, businessUnit);

        // Create a map of RI Src Result Audits by srcsn and critSn.
        Map<Pair<Long, Long>, List<RiSrcResultAudit>> riSrcResultAuditMap = new HashMap<>();
        for(RiSrcResultAudit audit : riSrcResultAudits) {
            List<RiSrcResultAudit> audits = riSrcResultAuditMap.get(new ImmutablePair<>(audit.getSrcsn(), audit.getCritSn()));
            if(!isNull(audits)) {
                audits.add(audit);
            } else {
                audits = new ArrayList<>();
                audits.add(audit);
                riSrcResultAuditMap.put(new ImmutablePair<>(audit.getSrcsn(), audit.getCritSn()), audits);
            }
        }

        // Iterate over the RI Src Result Audit map and process each list of RI Src Result Audit list.
        for(List<RiSrcResultAudit> audits : riSrcResultAuditMap.values()) {
            processSingleRiSrcResult(audits, idents);
        }

        // Commit the conversion for processing a part of the RI Results for a given Business Unit.
        session.getTransaction().commit();
    }

    // Convert the result attachments of a single RI Result so they are all RI module-type attachments.
    public void processSingleRiResult(List<RiResultAudit> audits, List<RiResultIdent> idents) {
        // Get the first RI Result Audit and check whether it has result attachments.
        RiResultAudit first = audits.get(0);
        if (first.getResultAttachmentGrp() != 0) {
            // Get the last RI Result Audit, which we will need to check to see whether it A) has attachments and
            // B) has attachments that differ from those for the first RI Result Attachment.
            RiResultAudit last = audits.get(audits.size() - 1);

            Long riResultPk = null;

            // Check whether the last riResultPk corresponds to actual RI Result.
            if (checkRiResultPk(last.getRiResultPk(), idents)) {
                riResultPk = last.getRiResultPk();
            } else if (checkRiResultPk(first.getRiResultPk(), idents)) {
                riResultPk = first.getRiResultPk();
            }

            if(!isNull(riResultPk)) {
                // As the first RI Result Audit does have result attachments, we know that these were created from DM
                // Templates attached to the RI Criteria or Common Criteria, and thus we know that we can convert them.
                // Get the G_CRIT_ATTACH records for the first RI Result Audit, which we are going to convert.
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());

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
                RiResult result = new RiResult();
                BeanUtils.copyProperties(last, result, new String[]{"riResultPk"});
                result.setRiResultPk(riResultPk);
                result.setResultAttachmentGrp(newAttachmentGrp);
                result.setRevision(result.getRevision() + 1);
                session.update(result);
                RiResultAudit newAudit = new RiResultAudit();
                BeanUtils.copyProperties(result, newAudit);
                session.save(newAudit);
            }
        }
    }

    // Check whether an riResultPk is actually used
    public boolean checkRiResultPk(Long riResultPk, List<RiResultIdent> idents) {
        for(RiResultIdent ident : idents) {
            if(((Long)ident.getRiResultPk()).equals(riResultPk)) {
                return true;
            }
        }
        return false;
    }

    // Convert the result attachments of a single RI Src Result so they are all RI attachments.
    public void processSingleRiSrcResult(List<RiSrcResultAudit> audits, List<RiSrcResultIdent> idents) {
        // Get the first RI Src Result Audit and check whether it has result attachments.
        RiSrcResultAudit first = audits.get(0);
        if (first.getResultAttachmentGrp() != 0) {
            // Get the last RI Src Result Audit, which we will need to check to see whether it A) has attachments and
            // B) has attachments that differ from those for the first RI Src Result Attachment.
            RiSrcResultAudit last = audits.get(audits.size() - 1);

            Long riSrcResultPk = null;
            // Check whether the last riSrcResultPk corresponds to an actual RI Src Result.
            if (checkRiSrcResultPk(last.getRiSrcResultPk(), idents)) {
                riSrcResultPk = last.getRiSrcResultPk();
            } else if (checkRiSrcResultPk(first.getRiSrcResultPk(), idents)) {
                riSrcResultPk = first.getRiSrcResultPk();
            }

            if(!isNull(riSrcResultPk)) {
                // As the first RI Src Result Audit does have result attachments, we know that these were created from DM
                // Templates attached to the RI Criteria or Common Criteria, and thus we know that we can convert them.
                // Get the G_CRIT_ATTACH records for the first RI Src Result Audit, which we are going to convert.
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());

                // Get a new RI attachment group to put the G attachments into.
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());

                // Check whether the last RI Src Result Audit has result attachments, and whether they differ from those
                // for the first RI Src Result Audit. If this is true, we will need to query for these and create new
                // RI_CRIT_ATTACH records for them new attachment group we just created.
                if (last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    // Get the RI_CRIT_ATTACH records for the last RI Src Result Audit.
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
                    // Recreate the RI attachments to have the new attachment group.
                    for (RiCritAttach riCritAttach : riCritAttachs) {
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
                for (GCritAttach gCritAttach : gCritAttachs) {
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


                // Update the RI Src Result and RI Src Result Audit records to reflect the changes made, including increasing
                // the revision.
                RiSrcResult result = new RiSrcResult();
                BeanUtils.copyProperties(last, result, new String[]{"riSrcResultPk"});
                result.setRiSrcResultPk(riSrcResultPk);
                result.setResultAttachmentGrp(newAttachmentGrp);
                result.setRevision(result.getRevision() + 1);
                session.update(result);
                RiSrcResultAudit newAudit = new RiSrcResultAudit();
                BeanUtils.copyProperties(result, newAudit);
                session.save(newAudit);
            }
        }
    }

    // Check whether an riSrcResultPk is actually used
    public boolean checkRiSrcResultPk(Long riSrcResultPk, List<RiSrcResultIdent> idents) {
        for(RiSrcResultIdent ident : idents) {
            if(((Long)ident.getRiSrcResultPk()).equals(riSrcResultPk)) {
                return true;
            }
        }
        return false;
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
            if ("Oracle".equalsIgnoreCase(dbType)) {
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

    // Get all the RI Result Audits for a given list of RI Results. These are sorted in order of lowest revision to
    // highest.
    private List<RiResultAudit> getRiResultAudits(List<RiResultIdent> idents, String businessUnit) {
        List<Long> risnList = idents.stream().map(ident -> ident.getRisn()).collect(Collectors.toList());
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResultAudit> criteria = builder.createQuery(RiResultAudit.class);
        Root<RiResultAudit> root = criteria.from(RiResultAudit.class);
        List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.in(root.get("risn")).value(risnList));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()]))).orderBy(builder.asc(root.get("revision")));
        List<RiResultAudit> response = session.createQuery(criteria).getResultList();
        return response;
    }

    // Get all the RI Src Result Audits for a given list of RI Src Results. These are sorted in order of lowest revision
    // to highest.
    private List<RiSrcResultAudit> getRiSrcResultAudits(List<RiSrcResultIdent> idents, String businessUnit) {
        List<Long> srcsnList = idents.stream().map(ident -> ident.getSrcsn()).collect(Collectors.toList());
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSrcResultAudit> criteria = builder.createQuery(RiSrcResultAudit.class);
        Root<RiSrcResultAudit> root = criteria.from(RiSrcResultAudit.class);
        List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.in(root.get("srcsn")).value(srcsnList));
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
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
