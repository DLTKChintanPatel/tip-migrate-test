// LINT_TAG AFDB935A3C00EF9EFFD43D8141A2BCE954BB1B55880CAC333487F42AEA5F37EF
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleAudit;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiFaiRequestDTO;
import com.tiptech.tipqadatamodel.util.DateUtils;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.util.StringUtils;

/**
 *
 * @author Paul
 */
@Repository(value = "RiFirstArticleDAO")
@Transactional
public class RiFirstArticleDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(RiFirstArticleDAO.class);

    @Autowired
    private DateUtils dateUtils;
    
    public RiFirstArticle getRiFirstArticle(long risn, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getRiFirstArticle(session, risn, busUnit);
    }
    
    public RiFirstArticle getRiFirstArticle(Session session, long risn, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiFirstArticle> criteria = builder.createQuery(RiFirstArticle.class);
        Root<RiFirstArticle> root = criteria.from(RiFirstArticle.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("risn"), risn));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.desc(root.get("riFirstArticleId")));

        List<RiFirstArticle> faList = session.createQuery(criteria).getResultList();

        if(faList.isEmpty()) {
            return null;
        }
        return faList.get(0);
    }

    public RiFirstArticle getRiFirstArticleById(Session session, long riFirstArticleId, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiFirstArticle> criteria = builder.createQuery(RiFirstArticle.class);
        Root<RiFirstArticle> root = criteria.from(RiFirstArticle.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("riFirstArticleId"), riFirstArticleId));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.desc(root.get("riFirstArticleId")));

        List<RiFirstArticle> faList = session.createQuery(criteria).getResultList();

        if(faList.isEmpty()) {
            return null;
        }
        return faList.get(0);
    }
        
    public List<RiFirstArticleTransact> getRiFirstArticleTransacts(Session session, long riFirstArticleId, String busUnit) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiFirstArticleTransact> criteria = builder.createQuery(RiFirstArticleTransact.class);
        Root<RiFirstArticleTransact> root = criteria.from(RiFirstArticleTransact.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.equal(root.get("businessUnit"), busUnit));
        predicates.add(builder.equal(root.get("riFirstArticleId"), riFirstArticleId));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("revision")));

        List<RiFirstArticleTransact> faList = session.createQuery(criteria).getResultList();
        return faList;
    }
    
    private long getMaxRevision(Session session, long riFirstArticleId, String businessUnit) {
        StringBuilder sql = new StringBuilder();
        sql.append("SELECT MAX(REVISION) AS MAXSN FROM RI_FIRST_ARTICLE_TRANSACT \n");
        sql.append("WHERE BUSINESS_UNIT = :bu and RI_FIRST_ARTICLE_ID = :id \n");

        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXSN", StandardBasicTypes.LONG);
        query.setParameter("bu", businessUnit);
        query.setParameter("id", riFirstArticleId);
        Long max = (Long)query.uniqueResult();
        if(max == null) {
            return 0;
        }
        return max.longValue();
    }

    public RiFirstArticle saveRiFirstArticle(Session session, RiFirstArticle riFirstArticle) {
        if(riFirstArticle.getRiFirstArticleId() == 0) {
            // new First Article
            ZNextId zNext = getNext("RI_FIRST_ARTICLE", riFirstArticle.getBusinessUnit(), "RI_FIRST_ARTICLE_ID");
            long faId = zNext.getNextId();
            riFirstArticle.setRiFirstArticleId(faId);
            riFirstArticle.setRevision(0L);
            if(StringUtils.isEmpty(riFirstArticle.getFaiComplete())) {
                riFirstArticle.setFaiComplete("F");
            }
            if(StringUtils.isEmpty(riFirstArticle.getFaiType())) {
                riFirstArticle.setFaiType("F");
            }
            if(StringUtils.isEmpty(riFirstArticle.getFaiComplete())) {
                riFirstArticle.setFaiComplete("F");
            }
            if(StringUtils.isEmpty(riFirstArticle.getForceFiOnNextR())) {
                riFirstArticle.setForceFiOnNextR("F");
            }
            if(StringUtils.isEmpty(riFirstArticle.getHardCopy())) {
                riFirstArticle.setHardCopy("F");
            }
        }
        
        riFirstArticle.setRevision(riFirstArticle.getRevision() + 1);
        session.saveOrUpdate(riFirstArticle);
        
        RiFirstArticleAudit audit = new RiFirstArticleAudit();
        PropertyHelper.copyProperties(riFirstArticle, audit);
        
        session.save(audit);
        
        return riFirstArticle;
    }

    public void saveRiFirstArticleTransacts(Session session, List<RiFirstArticleTransact> tlist) {
        long max = 0;
        for(RiFirstArticleTransact t : tlist) {
            if(t.getRevision() == 0 && max == 0){
                max = getMaxRevision(session, t.getRiFirstArticleId(), t.getBusinessUnit());
            }
            if(t.getRevision() == 0){
                max++;
                t.setRevision(max);
            }
            
            session.saveOrUpdate(t);
        }
    }

    public List<RiFirstArticle> getRiFaiQueryResult (RiFaiRequestDTO req, RiSetup riSetup, List<String> buList, boolean filterWithFirstRcptKeyRel) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        return getRiFaiQueryResult(session, req, riSetup, buList, filterWithFirstRcptKeyRel);
    }
    
    public List<RiFirstArticle> getRiFaiQueryResult (Session session, RiFaiRequestDTO req,  RiSetup riSetup, List<String> buList, boolean filterWithFirstRcptKeyRel) throws Exception {
        Criteria cr = session.createCriteria( RiFirstArticle.class );
        if (req.isIncludeMbu()) {
            cr.add( Restrictions.in( "businessUnit", buList ) );
        } else {
            cr.add( Restrictions.eq( "businessUnit", req.getBusinessUnit() ) );
        }
        if (!isNullorEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                cr.add( Restrictions.like("partNumber", req.getPartNumber() ) );
            } else {
                cr.add( Restrictions.eq( "partNumber", req.getPartNumber() ) );
            }
        }
        if (!isNullorEmpty(req.getPartRevision())) {
            if (req.getPartRevision().contains("%") || req.getPartRevision().contains("_")) {
                cr.add( Restrictions.like("partRevision", req.getPartRevision() ) );
            } else {
                cr.add( Restrictions.eq( "partRevision", req.getPartRevision() ) );
            }
        }
        if(!filterWithFirstRcptKeyRel || "M".equals(riSetup.getFirstRcptKeyRel()) || "B".equals(riSetup.getFirstRcptKeyRel())) {
            if (!isNullorEmpty(req.getManufacturer())) {
                if (req.getManufacturer().contains("%") || req.getManufacturer().contains("_")) {
                    cr.add(Restrictions.like("manufacturer", req.getManufacturer()));
                } else {
                    cr.add(Restrictions.eq("manufacturer", req.getManufacturer()));
                }
            }
        }

        if(!filterWithFirstRcptKeyRel || "S".equals(riSetup.getFirstRcptKeyRel()) || "B".equals(riSetup.getFirstRcptKeyRel())) {
            if (!isNullorEmpty(req.getVNumber())) {
                if (req.getVNumber().contains("%") || req.getVNumber().contains("_")) {
                    cr.add(Restrictions.like("VNumber", req.getVNumber()));
                } else {
                    cr.add(Restrictions.eq("VNumber", req.getVNumber()));
                }
            }
            if (!isNullorEmpty(req.getSiteCode())) {
                if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                    cr.add(Restrictions.like("siteCode", req.getSiteCode()));
                } else {
                    cr.add(Restrictions.eq("siteCode", req.getSiteCode()));
                }
            }
        }
        if(req.getFirstDate() != null){
            Date firstDate = DateUtils.truncate(req.getFirstDate());
            cr.add( Restrictions.ge( "firstDate", firstDate) );
            cr.add( Restrictions.lt( "firstDate", dateUtils.addDay(firstDate, 1) ) );
        }
        if (!isNullorEmpty(req.getPartType())) {
            if (req.getPartType().contains("%") || req.getPartType().contains("_")) {
                cr.add( Restrictions.like("partType", req.getPartType() ) );
            } else {
                cr.add( Restrictions.eq( "partType", req.getPartType() ) );
            }
        }
        if (!isNullorEmpty(req.getFaiType())) {
            cr.add( Restrictions.eq( "faiType", req.getFaiType() ) );
        }
        if (!isNullorEmpty(req.getReviewedBy())) {
            if (req.getReviewedBy().contains("%") || req.getReviewedBy().contains("_")) {
                cr.add( Restrictions.like("reviewedBy", req.getReviewedBy() ) );
            } else {
                cr.add( Restrictions.eq( "reviewedBy", req.getReviewedBy() ) );
            }
        }
        if(req.getReviewDate() != null){
            Date reviewDate = DateUtils.truncate(req.getReviewDate());
            cr.add( Restrictions.ge( "reviewDate", reviewDate) );
            cr.add( Restrictions.lt( "reviewDate", dateUtils.addDay(reviewDate, 1) ) );
        }
        if (!isNullorEmpty(req.getFaiOrgCode())) {
            if (req.getFaiOrgCode().contains("%") || req.getFaiOrgCode().contains("_")) {
                cr.add( Restrictions.like("faiOrgCode", req.getFaiOrgCode() ) );
            } else {
                cr.add( Restrictions.eq( "faiOrgCode", req.getFaiOrgCode() ) );
            }
        }
        if (!isNullorEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                cr.add( Restrictions.like("poNumber", req.getPoNumber() ) );
            } else {
                cr.add( Restrictions.eq( "poNumber", req.getPoNumber() ) );
            }
        }
        if(req.getRisn() != null){
            cr.add( Restrictions.eq( "risn", req.getRisn() ) );
        }
//        if (!isNullorEmpty(req.getPartRevision())) {
//            if (req.getPartRevision().contains("%") || req.getPartRevision().contains("_")) {
//                cr.add( Restrictions.like("partRevision", req.getPartRevision() ) );
//            } else {
//                cr.add( Restrictions.eq( "partRevision", req.getPartRevision() ) );
//            }
//        }
        if(req.getFaiComplete() != null){
            cr.add( Restrictions.eq( "faiComplete", req.getFaiComplete() ) );
        }
        if (!isNullorEmpty(req.getCompletedBy())) {
            if (req.getCompletedBy().contains("%") || req.getCompletedBy().contains("_")) {
                cr.add( Restrictions.like("completedBy", req.getCompletedBy() ) );
            } else {
                cr.add( Restrictions.eq( "completedBy", req.getCompletedBy() ) );
            }
        }
        if(req.getDateCompleted() != null){
            Date dateCompleted = DateUtils.truncate(req.getDateCompleted());
            cr.add( Restrictions.ge( "dateCompleted", dateCompleted ) );
            cr.add( Restrictions.lt( "dateCompleted", dateUtils.addDay(dateCompleted, 1) ) );
        }
        if (!isNullorEmpty(req.getHardCopy())) {
            if (req.getHardCopy().contains("%") || req.getHardCopy().contains("_")) {
                cr.add( Restrictions.like("hardCopy", req.getHardCopy() ) );
            } else {
                cr.add( Restrictions.eq( "hardCopy", req.getHardCopy() ) );
            }
        }
        cr.addOrder(Order.desc("riFirstArticleId"));
        cr.addOrder(Order.desc("revision"));

        List<RiFirstArticle> riFirstArticleList = (List<RiFirstArticle>) cr.list();
        return riFirstArticleList;
    }
    
    public boolean deleteRiFAI( long pk ) {
        StringBuilder sql = new StringBuilder(256);
        sql.append("DELETE FROM RI_FIRST_ARTICLE \n");
        sql.append("WHERE RI_FIRST_ARTICLE_PK = :pkey ");
        Session session = sessionFactory.openSession();
        
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        boolean response = false;
        
        try {
            NativeQuery query = session.createNativeQuery(sql.toString());
            query.setParameter("pkey", pk);
            query.executeUpdate();
            tx.commit();
            response = true;
        } catch (Exception e) {
            tx.rollback();
        } finally {
            session.close();
        }
        
        return response;
    }

    public RiFirstArticle getRiFirstArticleForAs9102(String partNumber, String partRevision, String serialNum, boolean useSerialNumber) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(RiFirstArticle.class);
        cr.add( Restrictions.eq( "partNumber", partNumber ) );
        cr.add( Restrictions.eq( "partRevision", partRevision ) );
        if ( useSerialNumber) {
            cr.add( Restrictions.eq( "serialNum", serialNum ) );
        }
        cr.addOrder(Order.desc("riFirstArticlePk"));
        List<RiFirstArticle> results = cr.list();
        if(results.isEmpty()) {
            return null;
        } else {
            return results.get(0);
        }
    }
}
