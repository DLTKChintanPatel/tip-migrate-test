// LINT_TAG FA3F7B762E53DCDBFD54BF273F0C098B004652B1D5C3844E82BA14D1EFFC94F0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.ArrayList;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "SupplierTypeDAO")
@Transactional
public class SupplierTypeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<SrVendorType> getSupplierTypes(List<String> businessUnitList, String rStatus) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(rStatus != null && "A".equals(rStatus))
        {
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        return (List<SrVendorType>) cr.list();
    }
    
    public List<SrVendorType> getSupplierTypes(List<String> businessUnitList, String rStatus, String code, String desc) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        if(!StringHelper.isNullorEmpty(rStatus) && "I".equals(rStatus)){
            cr.add(Restrictions.eq("RStatus", "I"));
        } else {
            cr.add(Restrictions.eq("RStatus", "A"));
        }
        if(!StringHelper.isNullorEmpty(code)){
            if(code.contains("%") || code.contains("_")){
                cr.add(Restrictions.like("vendorType", code));
            }else{
                cr.add(Restrictions.eq("vendorType", code));
            }
        }
        if(!StringHelper.isNullorEmpty(desc)){
            if(desc.contains("%") || desc.contains("_")){
                cr.add(Restrictions.like("vendorTypeDesc", desc));
            }else{
                cr.add(Restrictions.eq("vendorTypeDesc", desc));
            }
        }        
        return (List<SrVendorType>) cr.list();
    }
        
    public List<SrVendorType> isSupplierTypeExists(List<String> businessUnitList, String supplierType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.eq("vendorType", supplierType));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrVendorType> supplierTypes = cr.list();
        return supplierTypes;
    }
    
    public SrVendorType getSupplierType(String vendorType, String businessUnit){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.eq("vendorType", vendorType));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        SrVendorType capabilityCode = (SrVendorType) cr.uniqueResult();
        return capabilityCode;
    }
    
    public Boolean createOrUpdateSupplierType(SrVendorType srVendorType) throws SQLException{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        srVendorType.setDateRevised(dateUtils.getCurrentDBDate());
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(srVendorType); 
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

    public List<String> getSupplierTypes(String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<String> query = builder.createQuery(String.class);
        Root<SrVendorType> root = query.from(SrVendorType.class);
        List<Predicate> predicates = new ArrayList<>(1);
        predicates.add(builder.equal(root.get("businessUnit"), businessUnit));
        query.select(root.get("vendorType")).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));
        return session.createQuery(query).getResultList();
    }
}
