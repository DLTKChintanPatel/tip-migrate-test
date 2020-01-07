// LINT_TAG 8321B5AEF5CC2D4E77FC49FD99F4497FB9AA14AEE381CDE5C040B29ECBFF6A4D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GVendorSurvey;
import java.util.List;
import static java.util.Objects.isNull;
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
 * @author Dhaivat
 */
@Repository(value = "GVendorSurveyDAO")
@Transactional
public class GVendorSurveyDAO {
    final static Logger logger = LogManager.getLogger(GVendorSurveyDAO.class);
    
    @Autowired
    private SessionFactory sessionFactory;
        
    public boolean isSurveyApprovalClassUsed(String surveyApprovalClass, List<String> businessUnitList) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSurvey.class);
        cr.add(Restrictions.eq("appClass", surveyApprovalClass));
        cr.add(Restrictions.in("businessUnit", businessUnitList));
        List<GVendorSurvey> surveyApproval = cr.list();
        return surveyApproval.size() > 0;
    }
    
    public GVendorSurvey getSupplierRecord(String businessUnit,String supplier,String siteCode){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GVendorSurvey.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       cr.add(Restrictions.eq("siteCode", siteCode));
       GVendorSurvey siSuppRecord = (GVendorSurvey) cr.uniqueResult();
       return siSuppRecord;
    }
    
    public GVendorSurvey getSurveyRecord(String businessUnit,String supplier, String siteCode){
       Session session = sessionFactory.getCurrentSession();
       Criteria cr = session.createCriteria(GVendorSurvey.class);
       cr.add(Restrictions.eq("businessUnit", businessUnit));
       cr.add(Restrictions.eq("supplier", supplier));
       if(siteCode != null && !siteCode.isEmpty()) {
        cr.add(Restrictions.eq("siteCode", siteCode));
       }
       
       List<GVendorSurvey> surveyList = cr.list();
       
       if ( (surveyList.size()) == 0 ) {
           return new GVendorSurvey();
       } else {
           return (GVendorSurvey)surveyList.get(0);
       }
    }
    
    public GVendorSurvey getGVendorSurvey(String supplier, String siteCode, String businessUnit, boolean manageSupplierBySiteCode){
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GVendorSurvey.class);
        cr.add(Restrictions.eq("businessUnit", businessUnit));
        cr.add(Restrictions.eq("supplier", supplier));
        if(manageSupplierBySiteCode){
            cr.add(Restrictions.eq("siteCode", siteCode));
        } else {
            cr.add(Restrictions.eq("siteCode", "N/A"));
        }
        GVendorSurvey survey = (GVendorSurvey) cr.uniqueResult();
        if ( survey == null ) {
            logger.debug("GVendorSurvey: null");
        } else {
            logger.debug("GVendorSurvey: " + survey.toString());
        }
        return survey;
    }
    
    public Boolean createOrUpdateVendorSurvey(GVendorSurvey vendorSurvey){
        logger.debug("GVendorSurvey: " + vendorSurvey.toString());
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        Boolean isSuccess = false;
        try { 
            tx = session.beginTransaction(); 
            tx.setTimeout(1000); 
            session.saveOrUpdate(vendorSurvey); 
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
    
    public boolean migrateSurvey(Session session, String vendorNum, String defaultSiteCode, String siteCode, String businessUnit, GVendorSurvey survey, GVendorSurvey surveyWithSite) {

        boolean response = false;
        try {
            if (!isNull(survey) && isNull(surveyWithSite)) {
                GVendorSurvey surveyNew = new GVendorSurvey();
                BeanUtils.copyProperties(survey, surveyNew); 
                surveyNew.setSiteCode(siteCode);
                session.save(surveyNew);
            }
            response = true;
        } catch (Throwable e) {
            response = false;
            logger.error(e.getMessage(), e);
            throw e;
        }
        return response;
    }
    
}
