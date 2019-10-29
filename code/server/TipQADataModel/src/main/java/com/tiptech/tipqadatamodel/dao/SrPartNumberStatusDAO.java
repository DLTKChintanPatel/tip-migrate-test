// LINT_TAG EF72015DCDDECF05A2FD16E5A995FBC290AC440E73346E4C5B57CF68C13008EA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GHostVendorPartStatus;
import com.tiptech.tipqadatamodel.domain.SrPartNumberStatus;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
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
 * @author Dhaivat
 */
@Repository(value = "SrPartNumberStatusDAO")
@Transactional
public class SrPartNumberStatusDAO extends BaseDAO {
    @Autowired
    private SessionFactory sessionFactory;

    public SrPartNumberStatusDAO() {
    }

    @Override
    public Boolean saveOrUpdate(Object object){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(object);

//            SrPartNumberStatusAudit audit = new SrPartNumberStatusAudit();
//            BeanUtils.copyProperties(object, audit);
//            audit.setWhoModified("SYSTEM");
//            audit.setDateModified(new Date());
//
//            session.save(audit);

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

    @Override
    public Boolean saveObject(Object object){
        Transaction tx = null;
        Boolean isSuccess = false;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.save(object);

//            SrPartNumberStatusAudit audit = new SrPartNumberStatusAudit();
//            BeanUtils.copyProperties(object, audit);
//            audit.setWhoModified("SYSTEM");
//            audit.setDateModified(new Date());
//
//            session.save(audit);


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

    public SrPartNumberStatus getPartStatusRecord(String partNumber, String businessUnit) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));

        try {
            return (SrPartNumberStatus) cr.uniqueResult();
        } catch (Exception e) {
            return null;
        }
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
        cr.add(Restrictions.eq("siteCode", siteCode));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("hostOrganization", hostOrganization));
        SrPartNumberStatus partNumberStatus = (SrPartNumberStatus) cr.uniqueResult();
        return partNumberStatus;
    }

    public Boolean updateSmRecord(SrPartNumberStatus smRecord) throws Exception {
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

    private List<SrPartNumberStatus> getPNStatuses(String supplierNumber, String siteCode, String businessUnit) { 
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(SrPartNumberStatus.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteCode", siteCode));
        List response = cr.list();
        return response;
    }
    
    private SrPartNumberStatus getRecordByPNStatus(String businessUnit, String partNumber, String supplierNumber, String siteCode) {
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(SrPartNumberStatus.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("partNumber", partNumber));
       cr.add(Restrictions.eq("supplierNumber", supplierNumber));
       cr.add(Restrictions.eq("siteCode", siteCode));
       SrPartNumberStatus response = (SrPartNumberStatus) cr.uniqueResult();
       return response;
    }
    
    public void processPNStatus(Session session, String supplierNumber, String defaultSiteCode, String siteCode, String businessUnit) {
        List<SrPartNumberStatus> pnStatuses = getPNStatuses(supplierNumber, defaultSiteCode, businessUnit);
        for (SrPartNumberStatus pnStatus : pnStatuses) {
            String partNumber = pnStatus.getPartNumber();
            if (!isNull(getRecordByPNStatus(businessUnit, partNumber, supplierNumber, siteCode))) {
                pnStatus.setSiteCode(siteCode);
                session.save(pnStatus);
            }
        }
    }
    
    public GHostVendorPartStatus getGHostVendorPartStatus(String supplierNumber, String partNumber, String businessUnit, String siteCode, String hostOrganization) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GHostVendorPartStatus.class);
        cr.add(Restrictions.eq("supplierNumber", supplierNumber));
        cr.add(Restrictions.eq("partNumber", partNumber));
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("siteCode", siteCode));
        if (!StringHelper.isNullorEmpty(hostOrganization)) {
            cr.add(Restrictions.eq("hostOrganizationPart", hostOrganization));
        }
        GHostVendorPartStatus result = (GHostVendorPartStatus) cr.uniqueResult();
        return result;
    }

    public Boolean updateGHostVendorPartStatus(GHostVendorPartStatus gHostVendorPartStatus) {
        Transaction tx = null;
        ZNextId zNextIdGHostVendorPartStatus = null;
        if (gHostVendorPartStatus.getTransId() == 0) {
            zNextIdGHostVendorPartStatus = getNext("G_HOST_VENDOR_PART_STATUS", gHostVendorPartStatus.getBusinessUnit(), "TRANS_ID");
            gHostVendorPartStatus.setTransId(zNextIdGHostVendorPartStatus.getNextId());
        }
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gHostVendorPartStatus);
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