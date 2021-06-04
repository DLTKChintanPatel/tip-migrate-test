// LINT_TAG EAAA72DE90E49E3BE9F1F57DD6834C2BCFF50C22DB6BBD58A8A4A4366B57A0B1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorSites;
import java.util.ArrayList;
import java.util.List;
import javax.persistence.criteria.CriteriaBuilder;
import javax.persistence.criteria.CriteriaQuery;
import javax.persistence.criteria.Predicate;
import javax.persistence.criteria.Root;
import com.tiptech.tipqadatamodel.domain.GVendorSitesHist;
import org.apache.commons.lang3.StringUtils;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.LogManager;

/**
 *
 * @author Anand
 */
@Repository(value = "GVendorSitesDAO")
@Transactional
public class GVendorSitesDAO {
    
    final static Logger logger = LogManager.getLogger(GVendorSitesDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;

    @Autowired
    private GVendorDAO gVendorDAO;
    
    public GVendorSites getVendorDetails(long pk) {
        Session session = sessionFactory.getCurrentSession();
        return getVendorDetails(session, pk);
    }
    
    public GVendorSites getVendorDetails(Session session, long pk) {
        CriteriaBuilder builder = session.getCriteriaBuilder();
        CriteriaQuery<GVendorSites> criteria = builder.createQuery(GVendorSites.class);
        Root<GVendorSites> root = criteria.from(GVendorSites.class);

        final List<Predicate> predicates = new ArrayList<>(1);

        predicates.add(builder.equal(root.get("GVendorSitesPk"), pk));
        
        criteria.select(root).where(builder.and(predicates.toArray(new Predicate[predicates.size()])));

        List<GVendorSites> siteList = session.createQuery(criteria).getResultList();
        
        if(siteList.isEmpty()) {
            return null;
        }
        return siteList.get(0);
    }
    
    public GVendorSites getVendorDetails(String businessUnit,String siteCode, String VNumber){
       Session session = sessionFactory.getCurrentSession();
       return getVendorDetails(session, businessUnit, siteCode, VNumber);
    }
    
    public GVendorSites getVendorDetails(Session session, String businessUnit,String siteCode, String VNumber){
       Criteria cr = session.createCriteria(GVendorSites.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("siteCode", siteCode));
       cr.add(Restrictions.eq("VNumber", VNumber));
       GVendorSites vendorRecord = (GVendorSites) cr.uniqueResult();
       return vendorRecord;
    }
    
    //TODO all calls for a vendor site list -should- use this one, others left until we can find them all and fix them.
    public List<GVendorSites> getVendorSiteList(String supplier, String businessUnit, String rStatus, String activateSupplierBySiteCode) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSites.class);
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        if ( StringUtils.isNotEmpty(rStatus) ) {
            cr.add(Restrictions.eq("RStatus", rStatus));
        }
        if ( StringUtils.isNotEmpty(activateSupplierBySiteCode) ) {
            if ( "T".equals(activateSupplierBySiteCode) ) {
                cr.add(Restrictions.ne("siteCode", "N/A"));
            } else {
                cr.add(Restrictions.eq("siteCode", "N/A"));
            }
        }
        List<GVendorSites> vendorSites = cr.list();
        return vendorSites;
    }

    public List<GVendorSites> getVendorSites(String supplier, String businessUnit) {
        return getVendorSiteList(supplier, businessUnit, null, null);
    }
    
    public List<GVendorSites> getVendorSitesList(String supplier, String businessUnit) {
        return getVendorSiteList(supplier, businessUnit, "A", null);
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
            smRecord.setBypassFaiEngineering("F");
            smRecord.setBypassFaiManufacturing("F");
            smRecord.setBypassFaiRepair("F");
            if(smRecord.getGVendorSitesPk() != 0){
                session.update(smRecord);  
            } else {
                session.save(smRecord);
            }
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(session, smRecord.getVNumber(), smRecord.getBusinessUnit());
            boolean isDelete = smRecord.getRStatus().equals("I");
            GVendorSitesHist hist = makeHistoryObjectForGVendorSites(smRecord, latestSupplierRevision, isDelete);
            session.save(hist);
            tx.commit();
            session.close(); 
            isSuccess = true;
        } catch (Exception e) { 
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e; 
        } 
        return isSuccess;
    }
    
    public List<GVendorSites> getVendorSiteDetails(String businessUnit, String supplier, String useForReports) {
        Session session = sessionFactory.getCurrentSession();
        return getVendorSiteDetails(session, businessUnit, supplier, useForReports);
    }

    public List<GVendorSites> getVendorSiteDetails(Session session, String businessUnit, String supplier, String useForReports) {
        Criteria cr = session.createCriteria(GVendorSites.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("VNumber", supplier));
        cr.add(Restrictions.eq("useForReports", useForReports));
        List<GVendorSites> vendorRecord = (List<GVendorSites>) cr.list();
        return vendorRecord;
    }

    public Boolean saveOrUpdateGVendorSites(GVendorSites gVendorSites)  {
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        Transaction tx = null;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            gVendorSites.setBypassFaiEngineering("F");
            gVendorSites.setBypassFaiManufacturing("F");
            gVendorSites.setBypassFaiRepair("F");
            session.saveOrUpdate(gVendorSites);
            long latestSupplierRevision = gVendorDAO.getMaxSupplierRevision(session, gVendorSites.getVNumber(), gVendorSites.getBusinessUnit());
            boolean isDelete = gVendorSites.getRStatus().equals("I");
            GVendorSitesHist hist = makeHistoryObjectForGVendorSites(gVendorSites, latestSupplierRevision, isDelete);
            session.save(hist);
            tx.commit();
            isSuccess = true;
        } catch (Exception e) {
            if(tx != null) {
                tx.rollback();
            }
            logger.error("saveOrUpdateGVendorSites: " + gVendorSites, e);
            throw e;
        } finally {
            session.close();
        }
        return isSuccess;
    }

    private GVendorSitesHist makeHistoryObjectForGVendorSites(GVendorSites gVendorSites, long supplierRevision, boolean delete) {
        GVendorSitesHist hist = new GVendorSitesHist();
        BeanUtils.copyProperties(gVendorSites, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setGVendorSitesHistPk(0);
        if(delete) {
            hist.setRStatus("I");
        }
        return hist;
    }
}
