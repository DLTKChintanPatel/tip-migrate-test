// LINT_TAG CC874B6188CBAF4C153B2990BEC27928F52CA1615842F9D694276CF52935FB77
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorType;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.sql.SQLException;
import java.util.List;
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
}
