/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorSites;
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
 * @author Anand
 */
@Repository(value = "GVendorSitesDAO")
@Transactional
public class GVendorSitesDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public GVendorSites getVendorDetails(String businessUnit,String siteCode){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GVendorSites.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("siteCode", siteCode));
       GVendorSites vendorRecord = (GVendorSites) cr.uniqueResult();
       return vendorRecord;
    }

    public GVendorSites getVendorDetails(String businessUnit,String siteCode, String VNumber){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GVendorSites.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("siteCode", siteCode));
       cr.add(Restrictions.eq("VNumber", VNumber));
       GVendorSites vendorRecord = (GVendorSites) cr.uniqueResult();
       return vendorRecord;
    }

    public List<GVendorSites> getVendorSites(String supplier, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSites.class);
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List vendorSites = cr.list();
        return vendorSites;
    }
    
    public List<GVendorSites> getVendorSitesList(String supplier, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSites.class);
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("RStatus", "A"));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        List vendorSites = cr.list();
        return vendorSites;
    }
    
    /**
     *
     * @param smRecord
     * @return
     * @throws Exception
     */
    public Boolean updateSmRecord(GVendorSites smRecord) throws Exception {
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
