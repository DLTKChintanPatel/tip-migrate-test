// LINT_TAG 9EC109748B0E1AD2C0D9EB3BB0E3CA1E74B30125BB813F9C3914695DFEA938A9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorCommodityStatus;
import com.tiptech.tipqadatamodel.util.EnumTypes;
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


import java.util.List;



@Repository(value = "GHostVendorCommodityStatusDao")
@Transactional
public class GHostVendorCommodityStatusDao {
    
    final static Logger logger = LogManager.getLogger(GHostVendorCommodityStatusDao.class);
    
    @Autowired
    private SessionFactory sessionFactory;
    
    
    public List<GHostVendorCommodityStatus> getHostVendorCommodityStatuses(String businessUnit, EnumTypes.MRP_TYPE mrpType){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorCommodityStatus.class);
        cr.add(Restrictions.eq("hostMrpType", mrpType.getValue()));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("transtat", "R"));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationAsl", ""));
        cr.add(Restrictions.neOrIsNotNull("hostOrganizationVendor", ""));
        List<GHostVendorCommodityStatus> vendorCommodityStatuses = cr.list();
        return vendorCommodityStatuses;
    }
    public Boolean updateHostVendorCommodityStatus(GHostVendorCommodityStatus status, Transaction tx) throws Exception{
        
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
