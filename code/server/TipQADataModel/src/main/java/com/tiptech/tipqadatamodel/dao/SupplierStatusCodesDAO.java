/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrValidStatus;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

@Repository(value = "SupplierStatusCodesDAO")
@Transactional
public class SupplierStatusCodesDAO extends BaseDAO{
    public List<SrValidStatus> getSupplierStatusCodesList(List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrValidStatus> supplierStatusCodes = cr.list();
        return supplierStatusCodes;
    }
    
    public boolean isSupplierStatusCodeExists(String supplierStatusCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("statusCode", supplierStatusCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrValidStatus> supplierStatusCodes = cr.list();
        return supplierStatusCodes.size()>0? true : false;
    }
    
    public boolean isSupplierStatusCodeUsed(String supplierStatusCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("status", supplierStatusCode));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<SrValidStatus> supplierStatusCodes = cr.list();
        return supplierStatusCodes.size()>0? true : false;
    }
    
    public SrValidStatus getSupplierStatusCode(String statusCode, List<String> businessUnitList){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrValidStatus.class);
        cr.add(Restrictions.eq("supplierStatus", statusCode));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        SrValidStatus supplierStatusCodes = (SrValidStatus) cr.uniqueResult();
        return supplierStatusCodes;
    }
    
    public Boolean createOrUpdateSupplierStatusCode(SrValidStatus statusCode){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(statusCode); 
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
