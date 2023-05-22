// LINT_TAG A435EBEE2453D105995FB983A135C0DA2ED942FE78B0C961FE182E8588EE48B8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;



/**
 *
 * @author samiulislam
 */
@Repository(value = "GHostVendorPartStatusDAO")
@Transactional
public class GHostVendorPartStatusDAO{
    final static Logger logger = LogManager.getLogger(GHostVendorPartStatusDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    public Boolean updateHostVendorPartStatus(GHostVendorPartStatus status,Transaction tx) throws Exception{
        
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        
        try { 
                     
            session.update(status);           
            isSuccess = true;
            
        } catch (Exception e) {
            isSuccess = false;
           
            throw e; 
        } 
        return isSuccess;
    }
}
