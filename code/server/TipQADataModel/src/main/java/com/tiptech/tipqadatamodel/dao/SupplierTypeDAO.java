/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrVendorType;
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

/**
 *
 * @author Dhaivat
 */
@Repository(value = "SupplierTypeDAO")
@Transactional
public class SupplierTypeDAO extends BaseDAO{
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<SrVendorType> getSupplierTypes(List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        cr.add(Restrictions.eq("RStatus", "A"));
        return (List<SrVendorType>) cr.list();
    }
        
    public boolean isSupplierTypeExists(List<String> businessUnitList, String supplierType) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.eq("vendorType", supplierType));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrVendorType> supplierTypes = cr.list();
        return supplierTypes.size() > 0 ? true : false;
    }
    
    public SrVendorType getSupplierType(String vendorType, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrVendorType.class);
        cr.add(Restrictions.eq("vendorType", vendorType));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        SrVendorType capabilityCodes = (SrVendorType) cr.uniqueResult();
        return capabilityCodes;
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
