// LINT_TAG 8E8F9D3B4B5C8EB31AC4E213E0D9E7DAF764DA8E8EFCE0297E8526D058A27292
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GAutoLevel;
import java.util.List;
import javax.persistence.NoResultException;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Paul
 */
@Repository(value = "GAutoLevelDAO")
@Transactional
public class GAutoLevelDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GAutoLevel getAutoLevel(String autoLevel, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("autoLevel"), autoLevel)
        );
        GAutoLevel response = null;
        try {
            response = session.createQuery(criteria).getSingleResult();
        } catch (NoResultException e) {
            response = null;
        }

        return response;
    }
    
    public List<GAutoLevel> get1916Levels(String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("sampleType"), "1916")
        );
        criteria.orderBy(builder.asc(root.get("autoLevelOrder")));
        
        List<GAutoLevel> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
}
