// LINT_TAG 7159387708F0EF058E8C9D91450BE5AD02854A96027523F22683DC857034236D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorReportSetup;
import static java.util.Objects.isNull;
import com.tiptech.tipqadatamodel.domain.GVendorReportSetupHist;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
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
    final static Logger logger = LogManager.getLogger(GVendorReportSetupDAO.class);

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

    public Boolean createOrUpdateVendorReportSetup(GVendorReportSetup gVendorReportSetup, long latestSupplierRevision, boolean delete) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(gVendorReportSetup);
            GVendorReportSetupHist hist = makeHistoryObjectForGVendorReportSetup(gVendorReportSetup, latestSupplierRevision, delete);
            session.save(hist);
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
    
    public boolean migrateReportSetup(Session session, String vendorNum, String defaultSiteCode, 
            String siteCode, String businessUnit, GVendorReportSetup reportSetup, GVendorReportSetup reportSetupWithSite, long latestSupplierRevision) {
        
        boolean response = false;
        try {
            if (!isNull(reportSetup) && isNull(reportSetupWithSite)) {
                GVendorReportSetup reportSetupNew = new GVendorReportSetup();
                BeanUtils.copyProperties(reportSetup, reportSetupNew); 
                reportSetupNew.setSiteCode(siteCode);
                session.save(reportSetupNew);
                GVendorReportSetupHist hist = makeHistoryObjectForGVendorReportSetup(reportSetupNew, latestSupplierRevision, false);
                session.save(hist);
            }    
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        return response;
    }

    private GVendorReportSetupHist makeHistoryObjectForGVendorReportSetup(GVendorReportSetup gVendorReportSetup, long supplierRevision, boolean delete) {
        GVendorReportSetupHist hist = new GVendorReportSetupHist();
        BeanUtils.copyProperties(gVendorReportSetup, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setGVendorReportSetupHistPk(0);
        if(delete) {
            hist.setRStatus("I");
        }
        return hist;
    }
    
}
