// LINT_TAG 5C676034C1ACCE3F21B2C72FCEC02519781A2CBE027588E792553B712CF9C018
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
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.BeanUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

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
       List<QueryCondition> conditions = new ArrayList<>();
       conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
       conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
       if(manageBySiteCode){
           conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
       }
       conditions.add(new QueryCondition(ConditionType.EQ, "RStatus", RStatus));
       List<GVendorReportSetup> gVendorReportSetupList = queryList(GVendorReportSetup.class, conditions, session);
       if(gVendorReportSetupList!= null && gVendorReportSetupList.size() > 0){
           return gVendorReportSetupList.get(0);
       }
       return null;

       /*List<GVendorReportSetup> myList = cr.list();
       if (myList.size()  > 0){
           return (GVendorReportSetup)cr.list().get(0);
       } else {
           return new GVendorReportSetup();
       }*/
    }

    public Boolean createOrUpdateVendorReportSetup(GVendorReportSetup gVendorReportSetup, long latestSupplierRevision) {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(gVendorReportSetup);
            GVendorReportSetupHist hist = makeHistoryObjectForGVendorReportSetup(gVendorReportSetup, latestSupplierRevision);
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
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        return querySingle(session, GVendorReportSetup.class, conditions);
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
                GVendorReportSetupHist hist = makeHistoryObjectForGVendorReportSetup(reportSetupNew, latestSupplierRevision);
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

    private GVendorReportSetupHist makeHistoryObjectForGVendorReportSetup(GVendorReportSetup gVendorReportSetup, long supplierRevision) {
        GVendorReportSetupHist hist = new GVendorReportSetupHist();
        BeanUtils.copyProperties(gVendorReportSetup, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setGVendorReportSetupHistPk(0);
        return hist;
    }

}
