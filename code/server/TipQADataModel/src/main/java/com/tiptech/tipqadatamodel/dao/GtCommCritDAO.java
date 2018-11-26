/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCategory;
import com.tiptech.tipqadatamodel.domain.GtCommCrit;
import com.tiptech.tipqadatamodel.dto.GtCategoryRequestDTO;
import com.tiptech.tipqadatamodel.dto.GtCommCritRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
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
 * @author SriHarsha
 */
@Repository(value = "GtCommCritDAO")
@Transactional
public class GtCommCritDAO extends BaseDAO{

@Autowired
    private SessionFactory sessionFactory;

    public List<GtCommCrit> getCommonCalibration (List<String> businessUnits, GtCommCritRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCrit.class);
      
            if (req.getCritSn() != 0) {
                cr.add(Restrictions.like("CritSn", req.getCritSn()));
            }
    
        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                cr.add(Restrictions.like("CritCode", req.getCritCode()));
            } else {
                cr.add(Restrictions.eq("CritCode", req.getCritCode()));
            }
        }
        
         
            if (req.getCritRev()!=0) {
                cr.add(Restrictions.like("CritRev", req.getCritRev()));
            } 
         
          if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                cr.add(Restrictions.like("CritDesc", req.getCritDesc()));
            } else {
                cr.add(Restrictions.eq("CritDesc", req.getCritDesc()));
            }
        }
          
           if (!StringHelper.isNullorEmpty(req.getMeasurementReq())) {
            if (req.getMeasurementReq().contains("%") || req.getMeasurementReq().contains("_")) {
                cr.add(Restrictions.like("MeasurementReq", req.getMeasurementReq()));
            } else {
                cr.add(Restrictions.eq("MeasurementReq", req.getMeasurementReq()));
            }
        }
           
            if (!StringHelper.isNullorEmpty(req.getAlwNumValues())) {
            if (req.getAlwNumValues().contains("%") || req.getAlwNumValues().contains("_")) {
                cr.add(Restrictions.like("AlwNumValues", req.getAlwNumValues()));
            } else {
                cr.add(Restrictions.eq("AlwNumValues", req.getAlwNumValues()));
            }
        }
             
            if (req.getCritDate()!=null) {
                cr.add(Restrictions.like("CritDate", req.getCritDate()));
            } 
              if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                cr.add(Restrictions.like("WhoModified", req.getWhoModified()));
            } else {
                cr.add(Restrictions.eq("WhoModified", req.getWhoModified()));
            }
        }
              
       
            if (req.getSpecMin()!=null) {
                cr.add(Restrictions.like("SpecMin", req.getSpecMin()));
            } 
        
        
            if (req.getSpecMax()!=null) {
                cr.add(Restrictions.like("SpecMax", req.getSpecMax()));
            } 
        
        
            if (req.getTarget()!=null) {
                cr.add(Restrictions.like("Target", req.getTarget()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            if (req.getNewArticle().contains("%") || req.getNewArticle().contains("_")) {
                cr.add(Restrictions.like("NewArticle", req.getNewArticle()));
            } else {
                cr.add(Restrictions.eq("NewArticle", req.getNewArticle()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            if (req.getCalArticle().contains("%") || req.getCalArticle().contains("_")) {
                cr.add(Restrictions.like("CalArticle", req.getCalArticle()));
            } else {
                cr.add(Restrictions.eq("CalArticle", req.getCalArticle()));
            }
        }
        
       
            if (req.getInstMtsn()!=0) {
                cr.add(Restrictions.like("InstMtsn", req.getInstMtsn()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                cr.add(Restrictions.like("SkillLevel", req.getSkillLevel()));
            } else {
                cr.add(Restrictions.eq("SkillLevel", req.getSkillLevel()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                cr.add(Restrictions.like("Classification", req.getClassification()));
            } else {
                cr.add(Restrictions.eq("Classification", req.getClassification()));
            }
        }
        
       
            if (req.getAttachmentGrp()!=0) {
                cr.add(Restrictions.like("AttachmentGrp", req.getAttachmentGrp()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getPassFailRequired())) {
            if (req.getPassFailRequired().contains("%") || req.getPassFailRequired().contains("_")) {
                cr.add(Restrictions.like("PassFailRequired", req.getPassFailRequired()));
            } else {
                cr.add(Restrictions.eq("PassFailRequired", req.getPassFailRequired()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getUnits2())) {
            if (req.getUnits2().contains("%") || req.getUnits2().contains("_")) {
                cr.add(Restrictions.like("Units2", req.getUnits2()));
            } else {
                cr.add(Restrictions.eq("Units2", req.getUnits2()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if (req.getAppliesToPmNewArticle().contains("%") || req.getAppliesToPmNewArticle().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmNewArticle", req.getAppliesToPmNewArticle()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
            if (req.getAppliesToPmMonthly().contains("%") || req.getAppliesToPmMonthly().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmMonthly", req.getAppliesToPmMonthly()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmMonthly", req.getAppliesToPmMonthly()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if (req.getAppliesToPmQuarterly().contains("%") || req.getAppliesToPmQuarterly().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmQuarterly", req.getAppliesToPmQuarterly()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmQuarterly", req.getAppliesToPmQuarterly()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
            if (req.getAppliesToPmSemiAnnual().contains("%") || req.getAppliesToPmSemiAnnual().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmSemiAnnual", req.getAppliesToPmSemiAnnual()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmSemiAnnual", req.getAppliesToPmSemiAnnual()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
            if (req.getAppliesToPmAnnual().contains("%") || req.getAppliesToPmAnnual().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmAnnual", req.getAppliesToPmAnnual()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmAnnual", req.getAppliesToPmAnnual()));
            }
        }
        
        
            if (req.getAttachmentGrpTemplate()!=0) {
                cr.add(Restrictions.like("AttachmentGrpTemplate", req.getAttachmentGrpTemplate()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
            if (req.getAppliesToPmWeekly().contains("%") || req.getAppliesToPmWeekly().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmWeekly", req.getAppliesToPmWeekly()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmWeekly", req.getAppliesToPmWeekly()));
            }
        }
        
        
            if (req.getNegativeTolerance()!=null) {
                cr.add(Restrictions.like("NegativeTolerance", req.getNegativeTolerance()));
            }
        
        
            if (req.getBilateralTolerance()!=null) {
                cr.add(Restrictions.like("BilateralTolerance", req.getBilateralTolerance()));
            } 
        
        
            if (req.getPositiveTolerance()!=null) {
                cr.add(Restrictions.like("PositiveTolerance", req.getPositiveTolerance()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getMeasurementType())) {
            if (req.getMeasurementType().contains("%") || req.getMeasurementType().contains("_")) {
                cr.add(Restrictions.like("MeasurementType", req.getMeasurementType()));
            } else {
                cr.add(Restrictions.eq("MeasurementType", req.getMeasurementType()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getToleranceType())) {
            if (req.getToleranceType().contains("%") || req.getToleranceType().contains("_")) {
                cr.add(Restrictions.like("ToleranceType", req.getToleranceType()));
            } else {
                cr.add(Restrictions.eq("ToleranceType", req.getToleranceType()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getPreloadQtyType())) {
            if (req.getPreloadQtyType().contains("%") || req.getPreloadQtyType().contains("_")) {
                cr.add(Restrictions.like("PreloadQtyType", req.getPreloadQtyType()));
            } else {
                cr.add(Restrictions.eq("PreloadQtyType", req.getPreloadQtyType()));
            }
        }
        
        
            if (req.getNumberRowsPerPiece()!=0) {
                cr.add(Restrictions.like("NumberRowsPerPiece", req.getNumberRowsPerPiece()));
            } 
            
        
            if (req.getAttachmentGrpViewable()!=0) {
                cr.add(Restrictions.like("AttachmentGrpViewable", req.getAttachmentGrpViewable()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getGdtPrimary())) {
            if (req.getGdtPrimary().contains("%") || req.getGdtPrimary().contains("_")) {
                cr.add(Restrictions.like("GdtPrimary", req.getGdtPrimary()));
            } else {
                cr.add(Restrictions.eq("GdtPrimary", req.getGdtPrimary()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGdtDescription())) {
            if (req.getGdtDescription().contains("%") || req.getGdtDescription().contains("_")) {
                cr.add(Restrictions.like("GdtDescription", req.getGdtDescription()));
            } else {
                cr.add(Restrictions.eq("GdtDescription", req.getGdtDescription()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getToolNumbersRequired())) {
            if (req.getToolNumbersRequired().contains("%") || req.getToolNumbersRequired().contains("_")) {
                cr.add(Restrictions.like("ToolNumbersRequired", req.getToolNumbersRequired()));
            } else {
                cr.add(Restrictions.eq("ToolNumbersRequired", req.getToolNumbersRequired()));
            }
        }
        
        
            if (req.getMinimumNumberToolsRequired()!=0) {
                cr.add(Restrictions.like("MinimumNumberToolsRequired", req.getMinimumNumberToolsRequired()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getAllowAttributeSpecs())) {
            if (req.getAllowAttributeSpecs().contains("%") || req.getAllowAttributeSpecs().contains("_")) {
                cr.add(Restrictions.like("AllowAttributeSpecs", req.getAllowAttributeSpecs()));
            } else {
                cr.add(Restrictions.eq("AllowAttributeSpecs", req.getAllowAttributeSpecs()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
            if (req.getAppliesToPmUses().contains("%") || req.getAppliesToPmUses().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmUses", req.getAppliesToPmUses()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmUses", req.getAppliesToPmUses()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmIntervals())) {
            if (req.getAppliesToPmIntervals().contains("%") || req.getAppliesToPmIntervals().contains("_")) {
                cr.add(Restrictions.like("AppliesToPmIntervals", req.getAppliesToPmIntervals()));
            } else {
                cr.add(Restrictions.eq("AppliesToPmIntervals", req.getAppliesToPmIntervals()));
            }
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtCommCrit> list = cr.list();
        return list;

    }

    public GtCommCrit getCommonCalibration(String CritCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCrit.class);
        cr.add(Restrictions.eq("CritCode", CritCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtCommCrit response = (GtCommCrit) cr.uniqueResult();
        return response;
    }

    public void saveOrUpdateCommonCalibration(GtCommCrit gtCommCrit, Boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtCommCrit);
            } else {
                session.update(gtCommCrit);
            }

            tx.commit();
            session.close();
        } catch (Exception e) {
            if (tx != null) {
                tx.rollback();
            }
            session.close();
            throw e;
        }
    }

    public void deleteCommonCalibration(GtCommCrit commcrit) {
        Session session = sessionFactory.openSession();
        Transaction tx = session.beginTransaction();
        tx.setTimeout(10000);
        try {
            session.delete(commcrit);
            tx.commit();
            session.close();
        } catch (Exception e) {
            tx.rollback();
            session.close();
            throw e;
        }
    }
    
    
}

