<<<<<<< HEAD
// LINT_TAG 5B5AAD256E1C039D39451D3D4B9571BE626E77254DCB8DD8CDFF5A68B19F4423
=======
// LINT_TAG C1406A3A2B5BDF66D8BBF97A60FCA9D25D1151AAC40CB756C9F0391F0A08CB36
>>>>>>> 831719ffcf (TWJ-5272: Removed unnecessary files per review comments)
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

    public void convertRiResult(ConnectionSettings connectionSettings) throws Exception {
        dbType = connectionSettings.getDatabaseType();
        sessionFactory = getSessionFactoryForConfiguration(connectionSettings);
        session = sessionFactory.openSession();
        session.beginTransaction();

        if(!checkUpdate(dbType)) {
//            Log.appendLog("ConvertRiResult has already been run for this database");
            session.getTransaction().commit();
            session.close();
            sessionFactory.close();
            return;
        }

        Date startDate = getStartDate(dbType);

        MainMenu.initiateIndeterminateProgressBar("Updating RI Result attachments");
        Log.appendLog("Updating RI Result attachments");
//        Log.appendLog("Start Date: " + startDate);

        List<String> businessUnits = getBusinessUnits();

        List<RiRecord> riRecords = getRiRecords(startDate);
        Map<Pair<Long, String>, RiRecord> riRecordMap = new HashMap();
        for(RiRecord riRecord : riRecords) {
            riRecordMap.put(new ImmutablePair<>(riRecord.getRisn(), riRecord.getBusinessUnit()), riRecord);
        }

        List<RiResult> riResults = getRiResults(startDate, businessUnits);
        List<RiSrcResult> riSrcResults = getRiSrcResults(startDate, businessUnits);

        MainMenu.initiateProgressBar(riResults.size() + riSrcResults.size());

        session.getTransaction().commit();

        for(RiResult riResult : riResults) {
            session.beginTransaction();
            RiRecord riRecord = riRecordMap.get(new ImmutablePair<>(riResult.getRisn(), riResult.getBusinessUnit()));
            if(!isNull(riRecord)) {
                convertSingleRiResult(riRecord, riResult);
            }
            session.getTransaction().commit();
            MainMenu.addToProgressBar(1);
        }

        for(RiSrcResult riSrcResult : riSrcResults) {
            session.beginTransaction();
            RiRecord riRecord = riRecordMap.get(new ImmutablePair<>(riSrcResult.getSrcsn(), riSrcResult.getBusinessUnit()));
            if(!isNull(riRecord)) {
                convertSingleRiSrcResult(riRecord, riSrcResult);
            }
            session.getTransaction().commit();
            MainMenu.addToProgressBar(1);
        }


        session.beginTransaction();
        setUpdated(dbType);
        session.getTransaction().commit();

        session.close();
        sessionFactory.close();
    }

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

    public String getCheckUpdateFilename(String dbType) {
        String checkUpdateFilename = null;
        if ("oracle".equalsIgnoreCase(dbType)) {
            checkUpdateFilename = "o210604zz";
        } else if ("mssql".equalsIgnoreCase(dbType)) {
            checkUpdateFilename = "m210604zz";
        }
        return checkUpdateFilename;
    }

    public boolean checkUpdate(String dbType) throws Exception {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UPDATE_FILENAME FROM SQL_UPDATE WHERE UPDATE_FILENAME = :checkUpdateFilename AND 1 = 1");
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameter("checkUpdateFilename", getCheckUpdateFilename(dbType));
        List<String> items = query.list();
        return items.isEmpty();
    }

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

    public Date getStartDate(String dbType) throws Exception {
        String limitUpdate = null;
        if ("oracle".equalsIgnoreCase(dbType)) {
            limitUpdate = "o200325a";
        } else if ("mssql".equalsIgnoreCase(dbType)) {
            limitUpdate = "m200325a";
        }
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT UPDATE_FILENAME, VERSION, STARTED, COMPLETED FROM SQL_UPDATE ORDER BY UPDATE_FILENAME DESC");
        NativeQuery query = session.createNativeQuery(sql.toString());
        List<Object[]> items = query.list();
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

    public List<String> getBusinessUnits() {
        StringBuilder sql = new StringBuilder(1024);
        sql.append("SELECT BUSINESS_UNIT FROM G_BUSINESS_UNIT WHERE ATTACHMENT_OBTAIN_TEMPLATE = 'T'");
        NativeQuery query = session.createNativeQuery(sql.toString());
        return query.list();
    }

    public void convertSingleRiResult(RiRecord riRecord, RiResult riResult) {
        List<RiResultAudit> riResultAudits = getRiResultAudits(riResult);
        if(!riResultAudits.isEmpty()) {
            RiResultAudit first = riResultAudits.get(0);
            if (first.getResultAttachmentGrp() != 0) {
//                Log.appendLog("Converting Receiver Number: " + riRecord.getReceiverNum() + " RISN: " + riResult.getRisn() + " Crit Code: " + riResult.getCritCode() + " Business Unit: " + riResult.getBusinessUnit());
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());
                RiResultAudit last = riResultAudits.get(riResultAudits.size() - 1);
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());
                if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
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

    public void convertSingleRiSrcResult(RiRecord riRecord, RiSrcResult riSrcResult) {
        List<RiSrcResultAudit> riSrcResultAudits = getRiSrcResultAudits(riSrcResult);
        if(!riSrcResultAudits.isEmpty()) {
            RiSrcResultAudit first = riSrcResultAudits.get(0);
            if (first.getResultAttachmentGrp() != 0) {
//                Log.appendLog("Converting Source Number: " + riRecord.getReceiverNum() + " Source SN: " + riSrcResult.getSrcsn() + " Crit Code: " + riSrcResult.getCritCode() + " Business Unit: " + riSrcResult.getBusinessUnit());
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());
                RiSrcResultAudit last = riSrcResultAudits.get(riSrcResultAudits.size() - 1);
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());
                if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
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

    public long getNextId(String tableName, String fieldName, String businessUnit) {
        long nextId = 1;
        StatelessSession mySession = sessionFactory.openStatelessSession();
        Transaction tx = mySession.beginTransaction();
        try {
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
                ZNextId zNextId = items.get(0);
                nextId = zNextId.getNextId() + 1;
                zNextId.setNextId(nextId);
                mySession.update(zNextId);
            } else {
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
            tx.rollback();
            throw t;
        } finally {
            mySession.close();
        }
        return nextId;
    }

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
