// LINT_TAG 6E1D149BEA8750570BA172311C9CD763360810488D72694B3C8194144E4442C5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.util.EnumTypes;
import java.util.List;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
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
 * @author samiulislam
 */
@Repository(value = "GHostVendorPartStatusDAO")
@Transactional
public class GHostVendorPartStatusDAO{
    final static Logger logger = LogManager.getLogger(GHostVendorPartStatusDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<GHostVendorPartStatus> getHostVendorPartStatuses(String businessUnit, EnumTypes.MRP_TYPE mrpType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorPartStatus.class);
        cr.add(Restrictions.eq("hostMrpType", mrpType.getValue()));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("transtat", "R"));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationAsl", ""));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationPart",""));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationVendor", ""));
        List<GHostVendorPartStatus> vendorPartStatuses = cr.list();
        return vendorPartStatuses;
    }
    public Boolean updateHostVendorPartStatus(GHostVendorPartStatus status,Transaction tx) throws Exception{
        
        Session session = sessionFactory.getCurrentSession();
        Boolean isSuccess = false;
        
        try { 
            tx.setTimeout(1000);            
            session.update(status);           
            isSuccess = true;
            
        } catch (Exception e) {
            isSuccess = false;
           
            throw e; 
        } 
        return isSuccess;
    }
}
