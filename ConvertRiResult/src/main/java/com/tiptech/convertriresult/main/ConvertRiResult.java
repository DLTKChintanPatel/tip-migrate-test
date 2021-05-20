// LINT_TAG CE963A88FBF27117F4CEF096DB3FB6F111DF7E0C7FC51E994F59676C06129ACA
package com.tiptech.convertriresult.main;

import com.tiptech.convertriresult.domain.GCritAttach;
import com.tiptech.convertriresult.domain.GGrpToAttach;
import com.tiptech.convertriresult.domain.RiCritAttach;
import com.tiptech.convertriresult.domain.RiGrpToAttach;
import com.tiptech.convertriresult.domain.RiRecord;
import com.tiptech.convertriresult.domain.RiResult;
import com.tiptech.convertriresult.domain.RiResultAudit;
import com.tiptech.convertriresult.util.HostConnectionUtils;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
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

import static org.apache.commons.beanutils.PropertyUtils.copyProperties;

public class ConvertRiResult {
    private String dbType;
    private Session session;

    public void convertRiResult(String[] args) throws Exception {
        if (args.length == 6) {
            dbType = args[0];
            SessionFactory sessionFactory =
                    HostConnectionUtils.getSessionFactoryForConfiguration(args[0], args[1], args[2], args[3]);
            session = sessionFactory.openSession();
            SimpleDateFormat parser = new SimpleDateFormat("yyyy-MM-dd");
            Date startDate = parser.parse(args[4]);
            Date endDate = parser.parse(args[5]);
//            Date now = getDBCurrentDate();
            List<RiRecord> riRecords = getRiRecords(startDate, endDate);
            for(RiRecord riRecord : riRecords) {
                List<RiResult> riResults = getRiResults(riRecord);
                for(RiResult riResult : riResults) {
                    List<RiResultAudit> riResultAudits = getRiResultAudits(riResult);
                    if(!riResultAudits.isEmpty()) {
                        RiResultAudit first = riResultAudits.get(0);
                        if (first.getResultAttachmentGrp() != 0) {
                            List<GCritAttach> gCritAttachs = getGCritAttachs(first); //NOPMD
                            RiResultAudit last = riResultAudits.get(riResultAudits.size() - 1);
                            if(last.getResultAttachmentGrp() != first.getResultAttachmentGrp()) {
                                List<RiCritAttach> riCritAttachs = getRiCritAttachs(last); //NOPMD
                            } else {
                                // NOPMD
                            }
                            riResult.setRevision(riResult.getRevision() + 1);
                            // riResult.setRevisionDate(now);
                            session.saveOrUpdate(riResult);
                            RiResultAudit newRiResultAudit = new RiResultAudit();
                            copyProperties(newRiResultAudit, riResult);
                            session.save(newRiResultAudit);
                        }
                    }
                }
            }
        } else {
            System.err.println("Usage: java -jar <jar file> db-type db-url db-username db-password start-date end-date (dates are yyyy-MM-dd)");
        }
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

    private List<GCritAttach> getGCritAttachs(RiResultAudit riResultAudit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GCritAttach> criteria = builder.createQuery(GCritAttach.class);
        Root<GGrpToAttach> rootGrp = criteria.from(GGrpToAttach.class);
        Root<GCritAttach> rootCrit = criteria.from(GCritAttach.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(rootGrp.get("attachmentGrp"), riResultAudit.getResultAttachmentGrp()));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), riResultAudit.getBusinessUnit()));
        predicates.add(builder.equal(rootGrp.get("atSn"), rootCrit.get("atSn")));
        predicates.add(builder.equal(rootGrp.get("atRev"), rootCrit.get("atRev")));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), rootCrit.get("businessUnit")));
        criteria.select(rootCrit).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<GCritAttach> response = session.createQuery(criteria).getResultList();
        return response;
    }

    private List<RiCritAttach> getRiCritAttachs(RiResultAudit riResultAudit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiCritAttach> criteria = builder.createQuery(RiCritAttach.class);
        Root<RiGrpToAttach> rootGrp = criteria.from(RiGrpToAttach.class);
        Root<RiCritAttach> rootCrit = criteria.from(RiCritAttach.class);
        List<Predicate> predicates = new ArrayList<>(2);
        predicates.add(builder.equal(rootGrp.get("attachmentGrp"), riResultAudit.getResultAttachmentGrp()));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), riResultAudit.getBusinessUnit()));
        predicates.add(builder.equal(rootGrp.get("atSn"), rootCrit.get("atSn")));
        predicates.add(builder.equal(rootGrp.get("atRev"), rootCrit.get("atRev")));
        predicates.add(builder.equal(rootGrp.get("businessUnit"), rootCrit.get("businessUnit")));
        criteria.select(rootCrit).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<RiCritAttach> response = session.createQuery(criteria).getResultList();
        return response;
    }
}
