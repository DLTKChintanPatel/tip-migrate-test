// LINT_TAG 646EDE2617EB9D04EB4384C229730168166912C33C3D0A526B7054E429AB79FE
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
public class GAutoLevelDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public GAutoLevel getAutoLevel(String autoLevel, String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return getAutoLevel(session, autoLevel, busUnit);
    }
        
    public GAutoLevel getAutoLevel(Session session, String autoLevel, String busUnit) {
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
    
    @Transactional
    public List<GAutoLevel> get1916Levels(String busUnit) {
        Session session = sessionFactory.getCurrentSession();
        return get1916Levels(session, busUnit);
    }
    
    public List<GAutoLevel> get1916Levels(Session session, String busUnit) {
        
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
    
    @Transactional
    public List<GAutoLevel> getAutoLevelsList(String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit)
        );
        criteria.orderBy(builder.asc(root.get("autoLevelOrder")));
        
        List<GAutoLevel> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
    @Transactional
    public List<GAutoLevel> getAutoLevelsList(String sampleType, String busUnit) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GAutoLevel> criteria = builder.createQuery(GAutoLevel.class);
        Root<GAutoLevel> root = criteria.from(GAutoLevel.class);
        criteria.select(root).where(
                builder.equal(root.get("businessUnit"), busUnit),
                builder.equal(root.get("sampleType"), sampleType)
        );
        criteria.orderBy(builder.asc(root.get("autoLevelOrder")));
        
        List<GAutoLevel> response = session.createQuery(criteria).getResultList();

        return response;
    }
    
}
