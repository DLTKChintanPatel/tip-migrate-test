// LINT_TAG 36160A1549087BED78E9EF8996B5340C15D85265FDF45E8BDDC84B475158D07D

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtIntervalResult;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Root;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "GtIntervalResultDAO")
@Transactional
public class GtIntervalResultDAO extends BaseDAO{
    
    final static Logger logger = LogManager.getLogger(GtIntervalResultDAO.class);

    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GtIntervalResult> getGtIntervalResultList(String toolNum, String intervalType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtIntervalResult> criteria = builder.createQuery(GtIntervalResult.class);
        Root<GtIntervalResult> root = criteria.from(GtIntervalResult.class);
        criteria.select(root).where(
                builder.equal(root.get("toolNum"), toolNum),
                builder.equal(root.get("intervalType"), intervalType),
                builder.equal(root.get("businessUnit"), businessUnit)
        );
        List<GtIntervalResult> gtIntervalResultList = session.createQuery(criteria).getResultList();
        return gtIntervalResultList;
    }
    
    public GtIntervalResult getGtIntervalResult(String toolNum, String intervalType, String businessUnit, String rStatus){
        Session session = sessionFactory.getCurrentSession();
        return getGtIntervalResult(session, toolNum, intervalType, businessUnit, rStatus);
    }
    
    public GtIntervalResult getGtIntervalResult(Session session, String toolNum, String intervalType, String businessUnit, String rStatus){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GtIntervalResult> criteria = builder.createQuery(GtIntervalResult.class);
        Root<GtIntervalResult> root = criteria.from(GtIntervalResult.class);
        criteria.select(root).where(
                builder.equal(root.get("toolNum"), toolNum),
                builder.equal(root.get("intervalType"), intervalType),
                builder.equal(root.get("businessUnit"), businessUnit),
                builder.equal(root.get("RStatus"), rStatus)
        );
        GtIntervalResult gtIntervalResult = session.createQuery(criteria).uniqueResult();
        return gtIntervalResult;
    }
}
