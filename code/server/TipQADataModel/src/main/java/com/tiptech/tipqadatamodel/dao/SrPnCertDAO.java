/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.SrPnCert;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Anand
 */
@Repository(value = "SrPnCertDAO")
@Transactional
public class SrPnCertDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public SrPnCert getRecordByPN(String businessUnit,String partNumber,String supplierNumber, String siteCode){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(SrPnCert.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("partNumber", partNumber));
       cr.add(Restrictions.eq("supplierNumber", supplierNumber));
       cr.add(Restrictions.eq("siteCode", siteCode));
       SrPnCert clauseCode = (SrPnCert) cr.uniqueResult();
       return clauseCode;
    }
    
}
