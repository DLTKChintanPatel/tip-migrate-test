// LINT_TAG BD77DECA66BC1D5BA7EC42BE625FE807161E808A380DAC2462C2E72072DFDE44
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.RiFirstArticle;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleAudit;
import com.tiptech.tipqadatamodel.domain.RiFirstArticleTransact;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.PropertyHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.query.NativeQuery;
import org.hibernate.type.StandardBasicTypes;
import org.springframework.stereotype.Repository;
import org.springframework.util.StringUtils;

/**
 *
 * @author Paul
 */
@Repository(value = "RiFirstArticleDAO")
public class RiFirstArticleDAO extends BaseDAO {

    final static Logger logger = LogManager.getLogger(RiFirstArticleDAO.class);

    public RiFirstArticle getRiFirstArticle(Session session, long risn, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiFirstArticle> criteria = builder.createQuery(RiFirstArticle.class);
        Root<RiFirstArticle> root = criteria.from(RiFirstArticle.class);

        final List<Predicate> predicates = new ArrayList<>(2);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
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

}
