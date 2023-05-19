// LINT_TAG 48C6558731F9D322E2A2C1B485BDBB955E8EDF0609CEC8BDA0D9D673B84F906F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import com.tiptech.tipqadatamodel.domain.GVendorSurveyHist;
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

import static java.util.Objects.isNull;

/**
 *
 * @author Dhaivat
 */
@Repository(value = "GVendorSurveyDAO")
@Transactional
public class GVendorSurveyDAO extends BaseDAO {
    final static Logger logger = LogManager.getLogger(GVendorSurveyDAO.class);

    @Autowired
    private SessionFactory sessionFactory;

    public boolean isSurveyApprovalClassUsed(String surveyApprovalClass, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "appClass", surveyApprovalClass));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        List<GVendorSurvey> surveyApproval = queryList(GVendorSurvey.class, conditions, session);
        return surveyApproval.size() > 0;
    }

    public GVendorSurvey getSupplierRecord(String businessUnit,String supplier,String siteCode){
       Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
       GVendorSurvey siSuppRecord = querySingle(session, GVendorSurvey.class, conditions);
       return siSuppRecord;
    }

    public GVendorSurvey getSurveyRecord(String businessUnit,String supplier, String siteCode){
       Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
       if(siteCode != null && !siteCode.isEmpty()) {
           conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
       }

       List<GVendorSurvey> surveyList = queryList(GVendorSurvey.class, conditions, session);

       if ( (surveyList.size()) == 0 ) {
           return new GVendorSurvey();
       } else {
           return (GVendorSurvey)surveyList.get(0);
       }
    }

    public GVendorSurvey getGVendorSurvey(String supplier, String siteCode, String businessUnit, boolean manageSupplierBySiteCode, String defaultSiteCode) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        conditions.add(new QueryCondition(ConditionType.EQ, "supplier", supplier));
        if(manageSupplierBySiteCode){
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", siteCode));
        } else {
            conditions.add(new QueryCondition(ConditionType.EQ, "siteCode", defaultSiteCode));
        }
        GVendorSurvey survey = querySingle(session, GVendorSurvey.class, conditions);
        if ( survey == null ) {
            logger.debug("GVendorSurvey: null");
        } else {
            logger.debug("GVendorSurvey: " + survey.toString());
        }
        return survey;
    }

    public Boolean createOrUpdateVendorSurvey(GVendorSurvey vendorSurvey, long latestSupplierRevision){
        logger.debug("GVendorSurvey: " + vendorSurvey.toString());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            session.saveOrUpdate(vendorSurvey);
            GVendorSurveyHist hist = makeHistoryObjectForGVendorSurvey(vendorSurvey, latestSupplierRevision);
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

    public boolean migrateSurvey(Session session, String vendorNum, String defaultSiteCode, String siteCode, String businessUnit,
                                 GVendorSurvey survey, GVendorSurvey surveyWithSite, long latestSupplierRevision) {

        boolean response = false;
        try {
            if (!isNull(survey) && isNull(surveyWithSite)) {
                GVendorSurvey surveyNew = new GVendorSurvey();
                BeanUtils.copyProperties(survey, surveyNew);
                surveyNew.setSiteCode(siteCode);
                session.save(surveyNew);
                GVendorSurveyHist hist = makeHistoryObjectForGVendorSurvey(surveyNew, latestSupplierRevision);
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

    private GVendorSurveyHist makeHistoryObjectForGVendorSurvey(GVendorSurvey vendorSurvey, long supplierRevision) {
        GVendorSurveyHist hist = new GVendorSurveyHist();
        BeanUtils.copyProperties(vendorSurvey, hist);
        hist.setSupplierRevision(supplierRevision);
        hist.setGVendorSurveyHistPk(0);
        hist.setRStatus("A");
        return hist;
    }

}
