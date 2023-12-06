// LINT_TAG AFDB935A3C00EF9EFFD43D8141A2BCE954BB1B55880CAC333487F42AEA5F37EF
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.IpFirstReceipt;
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
import org.hibernate.Session;
import org.hibernate.Transaction;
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        if (req.isIncludeMbu()) {
            conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", buList));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", req.getBusinessUnit()));
        }
        if (!isNullorEmpty(req.getPartNumber())) {
            if (req.getPartNumber().contains("%") || req.getPartNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "partNumber", req.getPartNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", req.getPartNumber()));
            }
        }
        if (!isNullorEmpty(req.getPartRevision())) {
            if (req.getPartRevision().contains("%") || req.getPartRevision().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "partRevision", req.getPartRevision()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", req.getPartRevision()));
            }
        }
        if(!filterWithFirstRcptKeyRel || "M".equals(riSetup.getFirstRcptKeyRel()) || "B".equals(riSetup.getFirstRcptKeyRel())) {
            if (!isNullorEmpty(req.getManufacturer())) {
                if (req.getManufacturer().contains("%") || req.getManufacturer().contains("_")) {
                    conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturer", req.getManufacturer()));
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ, "manufacturer", req.getManufacturer()));
                }
            }
        }

        if(!filterWithFirstRcptKeyRel || "S".equals(riSetup.getFirstRcptKeyRel()) || "B".equals(riSetup.getFirstRcptKeyRel())) {
            if (!isNullorEmpty(req.getVNumber())) {
                if (req.getVNumber().contains("%") || req.getVNumber().contains("_")) {
                    conditions.add(new QueryCondition(ConditionType.LIKE, "VNumber", req.getVNumber()));
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ, "VNumber", req.getVNumber()));
                }
            }
            if (!isNullorEmpty(req.getSiteCode())) {
                if (req.getSiteCode().contains("%") || req.getSiteCode().contains("_")) {
                    conditions.add(new QueryCondition(ConditionType.LIKE, "siteCode", req.getSiteCode()));
                } else {
                    conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", req.getSiteCode()));
                }
            }
        }
        if(req.getFirstDate() != null){
            Date firstDate = DateUtils.truncate(req.getFirstDate());
            conditions.add(new QueryCondition(ConditionType.GE, "firstDate", firstDate));
            conditions.add(new QueryCondition(ConditionType.LT, "firstDate", dateUtils.addDay(firstDate, 1)));
        }
        if (!isNullorEmpty(req.getPartType())) {
            if (req.getPartType().contains("%") || req.getPartType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "partType", req.getPartType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "partType", req.getPartType()));
            }
        }
        if (!isNullorEmpty(req.getFaiType())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "faiType", req.getFaiType()));
        }
        if (!isNullorEmpty(req.getReviewedBy())) {
            if (req.getReviewedBy().contains("%") || req.getReviewedBy().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "reviewedBy", req.getReviewedBy()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "reviewedBy", req.getReviewedBy()));
            }
        }
        if(req.getReviewDate() != null){
            Date reviewDate = DateUtils.truncate(req.getReviewDate());
            conditions.add(new QueryCondition(ConditionType.GE, "reviewDate", reviewDate));
            conditions.add(new QueryCondition(ConditionType.LT, "reviewDate", dateUtils.addDay(reviewDate, 1)));
        }
        if (!isNullorEmpty(req.getFaiOrgCode())) {
            if (req.getFaiOrgCode().contains("%") || req.getFaiOrgCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "faiOrgCode", req.getFaiOrgCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "faiOrgCode", req.getFaiOrgCode()));
            }
        }
        if (!isNullorEmpty(req.getPoNumber())) {
            if (req.getPoNumber().contains("%") || req.getPoNumber().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "poNumber", req.getPoNumber()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "poNumber", req.getPoNumber()));
            }
        }
        if(req.getRisn() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "risn", req.getRisn()));
        }
//        if (!isNullorEmpty(req.getPartRevision())) {
//            if (req.getPartRevision().contains("%") || req.getPartRevision().contains("_")) {
//                cr.add( Restrictions.like("partRevision", req.getPartRevision() ) );
//            } else {
//                cr.add( Restrictions.eq( "partRevision", req.getPartRevision() ) );
//            }
//        }
        if(req.getFaiComplete() != null){
            conditions.add(new QueryCondition(ConditionType.EQ, "faiComplete", req.getFaiComplete()));
        }
        if (!isNullorEmpty(req.getCompletedBy())) {
            if (req.getCompletedBy().contains("%") || req.getCompletedBy().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "completedBy", req.getCompletedBy()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "completedBy", req.getCompletedBy()));
            }
        }
        if(req.getDateCompleted() != null){
            Date dateCompleted = DateUtils.truncate(req.getDateCompleted());
            conditions.add(new QueryCondition(ConditionType.GE, "dateCompleted", dateCompleted));
            conditions.add(new QueryCondition(ConditionType.LT, "dateCompleted", dateUtils.addDay(dateCompleted, 1)));
        }
        if (!isNullorEmpty(req.getHardCopy())) {
            if (req.getHardCopy().contains("%") || req.getHardCopy().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "hardCopy", req.getHardCopy()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "hardCopy", req.getHardCopy()));
            }
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "riFirstArticleId"));
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "revision"));

        List<RiFirstArticle> riFirstArticleList = queryList(RiFirstArticle.class, conditions, orders, session);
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orders = new ArrayList<>();

        conditions.add(new QueryCondition(ConditionType.EQ, "partNumber", partNumber));
        conditions.add(new QueryCondition(ConditionType.EQ, "partRevision", partRevision));
        if ( useSerialNumber) {
            conditions.add(new QueryCondition(ConditionType.EQ, "serialNum", serialNum));
        }
        orders.add(new OrderCondition(OrderType.ORDER_BY_DESC, "riFirstArticlePk"));

        List<RiFirstArticle> results = queryList(RiFirstArticle.class, conditions, orders, session);
        if(results.isEmpty()) {
            return null;
        } else {
            return results.get(0);
        }
    }

    public RiFirstArticle getRiFirstArticle(long riFirstArticlePk) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "riFirstArticlePk", riFirstArticlePk));
        RiFirstArticle riFirstArticle = querySingle(RiFirstArticle.class, conditions);
        return riFirstArticle;
    }
}
