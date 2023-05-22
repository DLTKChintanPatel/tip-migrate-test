// LINT_TAG A7C1953C004B56F14F48660A0C95C294285990DBAFE163E95FFF83625E7061C1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GBusinessUnit;
import com.tiptech.tipqadatamodel.domain.RiSetup;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.DetachedCriteria;
import org.hibernate.criterion.Projection;
import org.hibernate.criterion.Projections;
import org.hibernate.criterion.Restrictions;
import org.hibernate.criterion.Subqueries;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.*;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author Anand
 */
@Repository(value = "RiSetupDAO")
public class RiSetupDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    @Transactional
    public RiSetup getSiConfig(String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        return getSiConfig(session, businessUnit);
    }
    
    public RiSetup getSiConfig(Session session, String businessUnit){
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<RiSetup> criteria = builder.createQuery(RiSetup.class);
        Root<RiSetup> root = criteria.from(RiSetup.class);

        Subquery<Long> subquery = criteria.subquery(Long.class);
        Root<RiSetup> subRoot = subquery.from(RiSetup.class);
        subquery.select(builder.max(subRoot.get("risetupSn"))).where(builder.equal(subRoot.get("businessUnit"), businessUnit));

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        predicates.add(builder.equal(root.get("risetupSn"), subquery));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        RiSetup siConfig = session.createQuery(criteria).uniqueResult();

        return siConfig;
    }
    
    public Boolean updateRiSetup(RiSetup riSetup){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(riSetup); 
            tx.commit(); 
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            session.close(); 
            isSuccess = false;
            throw e; 
        } 
        return isSuccess;
    }
}
