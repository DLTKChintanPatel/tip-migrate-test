// LINT_TAG 9C31C567E76D877E9FCFA94B9FDE9B63805B21210F18F01947F4198F0C5D04BF
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleAudit;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.RiFaiRequestDTO;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.ArrayList;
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
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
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
	
    public List<RiFirstArticle> getRiFaiQueryResult (RiFaiRequestDTO req) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria( RiFirstArticle.class );
        cr.add( Restrictions.eq( "businessUnit", req.getBusinessUnit() ) );
        if(req.getPartNumber() != null){
            cr.add( Restrictions.eq( "partNumber", req.getPartNumber() ) );
        }
        if(req.getPartRevision() != null){
            cr.add( Restrictions.eq( "partRevision", req.getPartRevision() ) );
        }
        if(req.getManufacturer() != null){
           cr.add( Restrictions.eq( "manufacturer", req.getManufacturer() ) ); 
        }
        if(req.getVNumber() != null){
           cr.add( Restrictions.eq( "VNumber", req.getVNumber() ) );  
        }
        if(req.getSiteCode() != null){
            cr.add( Restrictions.eq( "siteCode", req.getSiteCode() ) );  
        }if(req.getFirstDate() != null){
            cr.add( Restrictions.eq( "firstDate", req.getFirstDate() ) );  
        }
        if(req.getPartType() != null){
            cr.add( Restrictions.eq( "partType", req.getPartType() ) );  
        }
        if(req.getFaiType() != null){
            cr.add( Restrictions.eq( "faiType", req.getFaiType() ) );
        }
        if(req.getReviewedBy() != null){
            cr.add( Restrictions.eq( "reviewedBy", req.getReviewedBy() ) );
        }
        if(req.getReviewDate() != null){
            cr.add( Restrictions.eq( "reviewDate", req.getReviewDate() ) );
        }
        if(req.getFaiOrgCode() != null){
            cr.add( Restrictions.eq( "faiOrgCode", req.getFaiOrgCode() ) );
        }
        if(req.getPoNumber() != null){
            cr.add( Restrictions.eq( "poNumber", req.getPoNumber() ) );
        }
        if(req.getRisn() != null){
            cr.add( Restrictions.eq( "poNumber", req.getPoNumber() ) );
        }
        if(req.getFaiComplete() != null){
            cr.add( Restrictions.eq( "faiComplete", req.getFaiComplete() ) );
        }
        if(req.getCompletedBy() != null){
            cr.add( Restrictions.eq( "completedBy", req.getCompletedBy() ) );
        }
        if(req.getDateCompleted() != null){
            cr.add( Restrictions.eq( "dateCompleted", req.getDateCompleted() ) );
        }
        if(req.getHardCopy() != null){
            cr.add( Restrictions.eq( "hardCopy", req.getHardCopy() ) );
        }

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

}
