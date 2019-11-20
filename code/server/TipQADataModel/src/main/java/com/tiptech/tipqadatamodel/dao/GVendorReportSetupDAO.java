// LINT_TAG C4D49CDE9FB927F812E673D5D05C899FEF1B1FA2F6F07ED5941E9ECF20974FA5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import static java.util.Objects.isNull;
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
 * @author jmc
 */
@Repository(value = "GVendorReportSetupDAO")
@Transactional
public class GVendorReportSetupDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;
        

    
    public GVendorReportSetup getReportSetupRecord(String businessUnit,String supplier, String siteCode, String RStatus, boolean manageBySiteCode){
       
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GVendorReportSetup.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       if(manageBySiteCode){
       cr.add(Restrictions.eq("siteCode", siteCode));
       }
       cr.add(Restrictions.eq("RStatus", RStatus));
       
       return (GVendorReportSetup) cr.uniqueResult();  
       
       /*List<GVendorReportSetup> myList = cr.list();
       if (myList.size()  > 0){
           return (GVendorReportSetup)cr.list().get(0);
       } else {
           return new GVendorReportSetup();
       }*/
    }
    
    public Boolean createOrUpdateVendorReportSetup(GVendorReportSetup gVendorReportSetup){
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(gVendorReportSetup); 
            tx.commit(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) { 
                tx.rollback(); 
            } 
            isSuccess = false;
            throw e; 
        } finally {
            session.close();
        }
        return isSuccess;
    }
    
    public GVendorReportSetup getGVendorReportSetup(String businessUnit,String supplier, String siteCode) {
        Session session = sessionFactory.getCurrentSession();
        return getGVendorReportSetup(session, businessUnit, supplier, siteCode);
    }
    
    public GVendorReportSetup getGVendorReportSetup(Session session, String businessUnit,String supplier, String siteCode) {
        Criteria cr = session.createCriteria(GVendorReportSetup.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("supplier", supplier));
        cr.add(Restrictions.eq("siteCode", siteCode));
        return (GVendorReportSetup) cr.uniqueResult();
    }
    
    public void processReportSetup(Session session, String vendorNum, String defaultSiteCode, String siteCode, String businessUnit) {
        GVendorReportSetup reportSetup = getReportSetupRecord(businessUnit, vendorNum, defaultSiteCode, "A", true);
        if (!isNull(reportSetup) && !isNull(getReportSetupRecord(businessUnit, vendorNum, siteCode, "A", true))) {
            reportSetup.setSiteCode(siteCode);
            session.save(reportSetup);
        }
    }
    
}
