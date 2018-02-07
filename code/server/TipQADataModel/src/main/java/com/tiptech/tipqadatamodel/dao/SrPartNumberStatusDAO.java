/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import static com.tiptech.tipqadatamodel.util.StringHelper.isNullorEmpty;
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
@Repository(value = "SrPartNumberStatusDAO")
@Transactional
public class SrPartNumberStatusDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public SrPartNumberStatusDAO() {
    }
    
    public SrPartNumberStatus getPartStatusRecord(String supplierNumber, 
                                            String partNumber,
                                            String siteCode,
                                            String businessUnit,
                                            String hostOrganization) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if(!isNullorEmpty(siteCode)){
            cr.add(Restrictions.eq("siteCode", siteCode));
        }
        if(!isNullorEmpty(hostOrganization)){
            cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        }
        SrPartNumberStatus partNumberStatus = (SrPartNumberStatus) cr.uniqueResult();
        return partNumberStatus;
    }
    
    public Boolean updateSmRecord(SrPartNumberStatus smRecord) throws Exception{
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(smRecord); 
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