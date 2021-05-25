// LINT_TAG 531DF2AE8A858835A43D6433DACFDC9265C3A54D41EC961AA288B6B65C2403A9
package com.tiptech.convertriresult.main;

import com.tiptech.convertriresult.domain.GCritAttach;
import com.tiptech.convertriresult.domain.GGrpToAttach;
import com.tiptech.convertriresult.domain.RiCritAttach;
import com.tiptech.convertriresult.domain.RiGrpToAttach;
import com.tiptech.convertriresult.domain.RiRecord;
import com.tiptech.convertriresult.domain.RiResult;
import com.tiptech.convertriresult.domain.RiResultAudit;
import com.tiptech.convertriresult.domain.RiSrcResult;
import com.tiptech.convertriresult.domain.RiSrcResultAudit;
import com.tiptech.convertriresult.domain.ZNextId;
import com.tiptech.convertriresult.util.HostConnectionUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.StatelessSession;
import org.hibernate.Transaction;
import org.hibernate.query.NativeQuery;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.sql.Timestamp;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Calendar;
import java.util.Date;
import java.util.GregorianCalendar;
import java.util.List;

import static com.tiptech.convertriresult.util.PropertyHelper.copyProperties;
import static java.util.Objects.isNull;

public class ConvertRiResult {
    private String dbType;
    private SessionFactory sessionFactory;
    private Session session;

    public void convertRiResult(String[] args) throws Exception {
        if (args.length == 6) {
            dbType = args[0];
            sessionFactory = HostConnectionUtils.getSessionFactoryForConfiguration(args[0], args[1], args[2], args[3]);
            session = sessionFactory.openSession();
            session.beginTransaction();

            SimpleDateFormat parser = new SimpleDateFormat("yyyy-MM-dd");
            Date startDate = parser.parse(args[4]);
            Date endDate = parser.parse(args[5]);
//            Date now = getDBCurrentDate();
            List<RiRecord> riRecords = getRiRecords(startDate, endDate);
            System.out.println("Results count: " + riRecords.size());
            for(RiRecord riRecord : riRecords) {
                if("S".equals(riRecord.getInspOrigin())) {
                    List<RiSrcResult> riSrcResults = getRiSrcResults(riRecord);
                    for(RiSrcResult riSrcResult : riSrcResults) {
                        convertSingleRiSrcResult(riRecord, riSrcResult);
                    }
                } else {
                    List<RiResult> riResults = getRiResults(riRecord);
                    for(RiResult riResult : riResults) {
                        convertSingleRiResult(riRecord, riResult);
                    }
                }
            }
            session.getTransaction().commit();
            session.close();
            sessionFactory.close();
        } else {
            System.err.println("Usage: java -jar <jar file> {MSSQL | Oracle} db-url db-username db-password start-date end-date (dates are yyyy-MM-dd)");
        }
    }

    public void convertSingleRiResult(RiRecord riRecord, RiResult riResult) {
        List<RiResultAudit> riResultAudits = getRiResultAudits(riResult);
        if(!riResultAudits.isEmpty()) {
            RiResultAudit first = riResultAudits.get(0);
            if (first.getResultAttachmentGrp() != 0) {
                System.out.println("Converting Receiver Number: " + riRecord.getReceiverNum() + " RISN: " + riResult.getRisn() + " Crit Code: " + riResult.getCritCode() + " Business Unit: " + riResult.getBusinessUnit());
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());
                RiResultAudit last = riResultAudits.get(riResultAudits.size() - 1);
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());
                if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
                    for(RiCritAttach riCritAttach : riCritAttachs) {
                        long newAtSn = getNextId("RI_CRIT_ATTACH", "ATTACHMENT", first.getBusinessUnit());
                        RiCritAttach newRiCritAttach = new RiCritAttach();
                        String[] excluded = new String[]{"riCritAttachPk", "atSn", "atRev"};
                        copyProperties(riCritAttach, newRiCritAttach, excluded);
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
                    copyProperties(gCritAttach, newRiCritAttach, excluded);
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
                copyProperties(riResult, newRiResultAudit);
                session.save(newRiResultAudit);
            } else {
                System.out.println("Skipping Receiver Number: " + riRecord.getReceiverNum() + " RISN: " + riResult.getRisn() + " Crit Code: " + riResult.getCritCode() + " Business Unit: " + riResult.getBusinessUnit());
            }
        }
    }

    public void convertSingleRiSrcResult(RiRecord riRecord, RiSrcResult riSrcResult) {
        List<RiSrcResultAudit> riSrcResultAudits = getRiSrcResultAudits(riSrcResult);
        if(!riSrcResultAudits.isEmpty()) {
            RiSrcResultAudit first = riSrcResultAudits.get(0);
            if (first.getResultAttachmentGrp() != 0) {
                System.out.println("Converting Source Receiver Number: " + riRecord.getReceiverNum() + " Source RISN: " + riSrcResult.getSrcsn() + " Crit Code: " + riSrcResult.getCritCode() + " Business Unit: " + riSrcResult.getBusinessUnit());
                List<GCritAttach> gCritAttachs = getGCritAttachs(first.getResultAttachmentGrp(), first.getBusinessUnit());
                RiSrcResultAudit last = riSrcResultAudits.get(riSrcResultAudits.size() - 1);
                long newAttachmentGrp = getNextId("RI_GRP_TO_ATTACH", "ATTACHMENT_GRP", first.getBusinessUnit());
                if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp() && last.getResultAttachmentGrp() != 0) {
                    List<RiCritAttach> riCritAttachs = getRiCritAttachs(last.getResultAttachmentGrp(), last.getBusinessUnit());
                    for(RiCritAttach riCritAttach : riCritAttachs) {
                        long newAtSn = getNextId("RI_CRIT_ATTACH", "ATTACHMENT", first.getBusinessUnit());
                        RiCritAttach newRiCritAttach = new RiCritAttach();
                        String[] excluded = new String[]{"riCritAttachPk", "atSn", "atRev"};
                        copyProperties(riCritAttach, newRiCritAttach, excluded);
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
                    copyProperties(gCritAttach, newRiCritAttach, excluded);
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
                copyProperties(riSrcResult, newRiSrcResultAudit);
                session.save(newRiSrcResultAudit);
            } else {
                System.out.println("Skipping Source Receiver Number: " + riRecord.getReceiverNum() + " Source RISN: " + riSrcResult.getSrcsn() + " Crit Code: " + riSrcResult.getCritCode() + " Business Unit: " + riSrcResult.getBusinessUnit());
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

    private List<RiRecord> getRiRecords(Date startDate, Date endDate) {
        Calendar calendar = new GregorianCalendar();
        calendar.setTime(endDate);
        calendar.add(Calendar.DATE, 1);
        endDate = calendar.getTime();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiRecord> criteria = builder.createQuery(RiRecord.class);
        Root<RiRecord> root = criteria.from(RiRecord.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.greaterThanOrEqualTo(root.get("dateModified"), startDate));
        predicates.add(builder.lessThan(root.get("dateModified"), endDate));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiRecord> response = session.createQuery(criteria).getResultList();
        return response;
    }

    private List<RiResult> getRiResults(RiRecord riRecord) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiResult> criteria = builder.createQuery(RiResult.class);
        Root<RiResult> root = criteria.from(RiResult.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("risn"), riRecord.getRisn()));
        predicates.add(builder.equal(root.get("businessUnit"), riRecord.getBusinessUnit()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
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

    private List<RiSrcResult> getRiSrcResults(RiRecord riRecord) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSrcResult> criteria = builder.createQuery(RiSrcResult.class);
        Root<RiSrcResult> root = criteria.from(RiSrcResult.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(root.get("srcsn"), !isNull(riRecord.getSrcsn()) && riRecord.getSrcsn() != 0 ? riRecord.getSrcsn() : riRecord.getRisn()));
        predicates.add(builder.equal(root.get("businessUnit"), riRecord.getBusinessUnit()));
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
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
