// LINT_TAG 74B49AC37581D836541D128982890AA6C2C11157D0D9BAD5174F66F5E2A3ED35
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.ChType;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import java.util.ArrayList;
import java.util.List;

import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;

/**
 *
 * @author rs
 */

@Repository(value = "ChTypeDAO")
@Transactional
public class ChTypeDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public ChType getChType( String type, long typeRev, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria ca = session.createCriteria(ChType.class);
        ca.add(Restrictions.in("businessUnit", businessUnitList));
        if(typeRev > 0){
           ca.add(Restrictions.eq("typeRev", typeRev)); 
        }else{
            ca.add(Restrictions.eq("RStatus", "A")); 
        }
        ca.add(Restrictions.eq("chType", type));
        ChType caTypes = (ChType) ca.uniqueResult();   
        return caTypes;
    }
    
    public List<ChType> getChTypesToCreate(List<String> chTypesToCreate, List<String> businessUnitList) throws Exception {
        List<ChType> chTypes = null;
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(ChType.class);
        if(chTypesToCreate.size() > 0){
            cr.add(Restrictions.in("chType", chTypesToCreate));
        }
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.addOrder(Order.asc("chType"));
        cr.addOrder(Order.asc("typeOrder"));
        chTypes = cr.list();
        return chTypes;
    }
    
    public List<ChType> getChTypeList(String chType, String rStatus, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(2);
        
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!isNullorEmpty(chType)) {
            predicates.add(builder.like(root.get("chType"), chType));
        }
        
        if(!isNullorEmpty(rStatus)){
            predicates.add(builder.equal(root.get("RStatus"), rStatus));
        }else{
            predicates.add(builder.equal(root.get("RStatus"), "A"));
        }
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChType> chTypeList = session.createQuery(criteria).getResultList();
        return chTypeList;
    }

    public List<ChType> getAllChTypeList(List<String> buList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.in(root.get("businessUnit")).value(buList));

        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        criteria.select(root).orderBy(
                builder.asc(root.get("chType")),
                builder.desc(root.get("typeRev"))
        );

        List<ChType> chTypeList = new ArrayList<>();
        String lstType = "";
        List<ChType> tmpList = session.createQuery(criteria).getResultList();
        for (ChType item : tmpList) {
            if (!lstType.equals(item.getChType())) {
                chTypeList.add(item);
                lstType = item.getChType();
            }
        }

        return chTypeList;
    }
    
    public List<ChType> getChTypeHistory(String chType, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<ChType> criteria = builder.createQuery(ChType.class);
        Root<ChType> root = criteria.from(ChType.class);
        List<Predicate> predicates = new ArrayList<>(2);
        
        predicates.add(builder.in(root.get("businessUnit")).value(businessUnitList));
        
        if(!isNullorEmpty(chType)) {
            predicates.add(builder.like(root.get("chType"), chType));
        }
        
        criteria.orderBy(builder.desc(root.get("typeRev")));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        List<ChType> chTypeList = session.createQuery(criteria).getResultList();
        return chTypeList;
    }
}
