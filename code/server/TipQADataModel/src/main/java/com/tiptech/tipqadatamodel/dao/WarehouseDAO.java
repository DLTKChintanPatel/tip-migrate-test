// LINT_TAG B525572EA1D6D59984386BF3C9C89F33E0DC007CFFF8ECB19FFDC1EFC71AE300
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GWarehouse;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author rs
 */

@Repository(value = "WarehouseDAO")
@Transactional
public class WarehouseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<GWarehouse> getWarehouseList(List<String> businessUnits, String warehouse, String location, String country,String reqBaanAutomation, String autoCompleteReceiver){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GWarehouse.class);
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.add(Restrictions.eq("RStatus", "A"));
        if(!StringHelper.isNullorEmpty(warehouse)){
           if(warehouse.contains("%") || warehouse.contains("_")){
               cr.add(Restrictions.like("warehouse", warehouse));
           }else{
               cr.add(Restrictions.eq("warehouse", warehouse));
           }
        }
        if(!StringHelper.isNullorEmpty(location)){
           if(location.contains("%") || location.contains("_")){
               cr.add(Restrictions.like("location", location));
           }else{
               cr.add(Restrictions.eq("location", location));
           }
        }
        if(!StringHelper.isNullorEmpty(country)){
           if(country.contains("%") || country.contains("_")){
               cr.add(Restrictions.like("country", country));
           }else{
               cr.add(Restrictions.eq("country", country));
           }
        }
        if(!StringHelper.isNullorEmpty(reqBaanAutomation)){
            cr.add(Restrictions.eq("reqBaanAutomation", reqBaanAutomation));
        }
        if(!StringHelper.isNullorEmpty(autoCompleteReceiver)){         
            cr.add(Restrictions.eq("autoCompleteReceiver", autoCompleteReceiver));
        }
        List<GWarehouse> warehouseList = cr.list();
        return warehouseList;
    }
    
    public List<GWarehouse> getWarehouseList(List<String> businessUnits, String warehouse, String location, String country, String reqBaanAutomation, String autoCompleteReceiver, String RStatus) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWarehouse> criteria = builder.createQuery(GWarehouse.class);
        Root<GWarehouse> root = criteria.from(GWarehouse.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(builder.equal(root.get("RStatus"), RStatus));
        predicates.add(root.get("businessUnit").in(businessUnits));
        if (!StringHelper.isNullorEmpty(warehouse)) {
            if (warehouse.contains("%") || warehouse.contains("_")) {
                predicates.add(builder.like(root.get("warehouse"), warehouse));
            } else {
                predicates.add(builder.equal(root.get("warehouse"), warehouse));
            }
        }

        if (!StringHelper.isNullorEmpty(location)) {
            if (location.contains("%") || location.contains("_")) {
                predicates.add(builder.like(root.get("location"), location));
            } else {
                predicates.add(builder.equal(root.get("location"), location));
            }
        }

        if (!StringHelper.isNullorEmpty(country)) {
            if (country.contains("%") || country.contains("_")) {
                predicates.add(builder.like(root.get("country"), country));
            } else {
                predicates.add(builder.equal(root.get("country"), country));
            }
        }

        if (!StringHelper.isNullorEmpty(reqBaanAutomation)) {
            predicates.add(builder.equal(root.get("reqBaanAutomation"), reqBaanAutomation));
        }

        if (!StringHelper.isNullorEmpty(autoCompleteReceiver)) {
            predicates.add(builder.equal(root.get("autoCompleteReceiver"), autoCompleteReceiver));
        }
        criteria.select(root).where(predicates.toArray(new Predicate[]{}));
        List<GWarehouse> warehouseList = session.createQuery(criteria).getResultList();
        return warehouseList;
    }

    public GWarehouse getWarehouse(String warehouse, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();

        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GWarehouse> criteria = builder.createQuery(GWarehouse.class);
        Root<GWarehouse> root = criteria.from(GWarehouse.class);

        List<Predicate> predicates = new ArrayList<>();
        predicates.add(root.get("businessUnit").in(businessUnits));
        if (!StringHelper.isNullorEmpty(warehouse)) {
            if (warehouse.contains("%") || warehouse.contains("_")) {
                predicates.add(builder.like(root.get("warehouse"), warehouse));
            } else {
                predicates.add(builder.equal(root.get("warehouse"), warehouse));
            }
        }
        criteria.select(root).where(predicates.toArray(new Predicate[]{}));
        return session.createQuery(criteria).getSingleResult();
    }

    public GWarehouse saveOrUpdateWarehouseRecord(GWarehouse record, boolean isNew) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNew) {
                session.save(record);
            } else {
                session.update(record);
            }
            tx.commit();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            throw e;
        } finally {
            session.close();
        }
        return record;
    }
}
