// LINT_TAG 7A1399F1819192ED25EFF5638D39A2060E867B31DFA64CC9B138DD918DA718BA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;


import com.tiptech.tipqadatamodel.domain.GFracasIdentifier;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.codehaus.plexus.util.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "FracasIdentifierDAO")
@Transactional
public class FracasIdentifierDAO {
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GFracasIdentifier> getFracasIdentifierList(List<String> buList, String rStatus, String fracasIdentifier, String description) {
        Session session = sessionFactory.getCurrentSession();
        
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFracasIdentifier> criteria = builder.createQuery(GFracasIdentifier.class);
        Root<GFracasIdentifier> root = criteria.from(GFracasIdentifier.class);

        final List<Predicate> predicates = new ArrayList<>(4);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));
        predicates.add(builder.equal(root.get("RStatus"), rStatus));
        
        if (StringUtils.isNotEmpty(fracasIdentifier)) {
            if(fracasIdentifier.contains("%") || fracasIdentifier.contains("_")) {
                predicates.add(builder.like(root.get("fracasIdentifier"), fracasIdentifier));
            } else {
                predicates.add(builder.equal(root.get("fracasIdentifier"), fracasIdentifier));
            }
        }
        
        if (StringUtils.isNotEmpty(description)) {
            if(description.contains("%") || description.contains("_")) {
                predicates.add(builder.like(root.get("description"), description));
            } else {
                predicates.add(builder.equal(root.get("description"), description));
            }
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.orderBy(builder.asc(root.get("fracasIdentifier")));

        List<GFracasIdentifier> response = session.createQuery(criteria).getResultList();

        return response;
    }
   
    public List<GFracasIdentifier> getAcitveOrDeactiveFracasIdentifier(List<String> businessUnits, String rStatus) {
        Session session = sessionFactory.getCurrentSession();

        Criteria cr = session.createCriteria(GFracasIdentifier.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", rStatus));
        cr.addOrder(Order.asc("fracasIdentifier"));
        List<GFracasIdentifier> fracasIdentifierList = cr.list();
        return fracasIdentifierList;     
    }
    
    public GFracasIdentifier getFracasIdentifier(String fracas, List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        return getFracasIdentifier(session, fracas, buList);
    }
    
    public GFracasIdentifier getFracasIdentifier(Session session, String fracas, List<String> buList) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFracasIdentifier> criteria = builder.createQuery(GFracasIdentifier.class);
        Root<GFracasIdentifier> root = criteria.from(GFracasIdentifier.class);
        criteria.select(root).where(
            builder.equal(root.get("fracasIdentifier"), fracas),
            builder.in(root.get("businessUnit")).value(buList)
        );
        List<GFracasIdentifier> fracasList = session.createQuery(criteria).getResultList();
        if(fracasList.isEmpty()) {
            return null;
        }
        return fracasList.get(0);
    }
    
    public GFracasIdentifier getFracasIdentifier(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GFracasIdentifier> criteria = builder.createQuery(GFracasIdentifier.class);
        Root<GFracasIdentifier> root = criteria.from(GFracasIdentifier.class);
        criteria.select(root).where(
            builder.equal(root.get("GFracasIdentifierPk"), pk)
        );
        List<GFracasIdentifier> fracasList = session.createQuery(criteria).getResultList();
        if(fracasList.isEmpty()) {
            return null;
        }
        return fracasList.get(0);
    }
    
}
