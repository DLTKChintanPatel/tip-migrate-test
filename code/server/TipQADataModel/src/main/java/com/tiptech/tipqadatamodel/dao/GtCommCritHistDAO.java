/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.dto.GtCommCritHistRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.ArrayList;
import java.util.List;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.Transaction;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author Pankaj
 */
@Repository(value="GtCommCritHistDAO")
@Transactional
public class GtCommCritHistDAO extends BaseDAO{
   @Autowired
    private SessionFactory sessionFactory;
   
   public List<GtCommCritHist> getCommonCalibrationHist (List<String> businessUnits, GtCommCritHistRequestDTO req) {
        Session session = sessionFactory.getCurrentSession();
        List<QueryCondition> conditions = new ArrayList<>();
      
        if (req.getCritSn() != 0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "critSn", req.getCritSn()));
        }
    
        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critCode", req.getCritCode()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critCode", req.getCritCode()));
            }
        }
        
         
        if (req.getCritRev()!=0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "critRev", req.getCritRev()));
        }
         
        if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "critDesc", req.getCritDesc()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "critDesc", req.getCritDesc()));
            }
        }
        if(!StringHelper.isNullorEmpty(req.getMeasurementReq())){
           if("T".equals(req.getMeasurementReq())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "measurementReq", "T"));
            } else if("F".equals(req.getMeasurementReq())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "measurementReq", "F"));

            }
      }           
       if (!StringHelper.isNullorEmpty(req.getAlwNumValues())) {
            
            if("T".equals(req.getAlwNumValues())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "alwNumValues", "T"));
        } else if("F".equals(req.getAlwNumValues())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "alwNumValues", "F"));
        }
             
    }
             
            if (req.getCritDate()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "CritDate", req.getCritDate()));
            } 
              if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "whoModified", req.getWhoModified()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "whoModified", req.getWhoModified()));
            }
        }
              
       
            if (req.getSpecMin()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "specMin", req.getSpecMin()));
            } 
        
        
            if (req.getSpecMax()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "specMax", req.getSpecMax()));
            } 
        
        
            if (req.getTarget()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "target", req.getTarget()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            
            if("T".equals(req.getNewArticle())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "newArticle", "T"));

        } else if("F".equals(req.getNewArticle())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "newArticle", "F"));

        }
    }
        
        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            
              if("T".equals(req.getCalArticle())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "calArticle", "T"));

        } else if("F".equals(req.getCalArticle())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "calArticle", "F"));

        }
    }
        
       
            if (req.getInstMtsn()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "instMtsn", req.getInstMtsn()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "skillLevel", req.getSkillLevel()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "skillLevel", req.getSkillLevel()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "classification", req.getClassification()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "classification", req.getClassification()));
            }
        }
        
       
            if (req.getAttachmentGrp()!=0) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrp", req.getAttachmentGrp()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getPassFailRequired())) {
                      
              if("T".equals(req.getPassFailRequired())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "passFailRequired", "T"));

        } else if("F".equals(req.getPassFailRequired())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "passFailRequired", "F"));

        }     
    }
        
        if (!StringHelper.isNullorEmpty(req.getUnits2())) {
            if (req.getUnits2().contains("%") || req.getUnits2().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "units2", req.getUnits2()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "units2", req.getUnits2()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if("T".equals(req.getAppliesToPmNewArticle())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmNewArticle", "T"));

        } else if("F".equals(req.getAppliesToPmNewArticle())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmNewArticle", "F"));

        }     
    }
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
         if("T".equals(req.getAppliesToPmMonthly())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmMonthly", "T"));

        } else if("F".equals(req.getAppliesToPmMonthly())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmMonthly", "F"));

        }         
    }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if("T".equals(req.getAppliesToPmQuarterly())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmQuarterly", "T"));

        } else if("F".equals(req.getAppliesToPmQuarterly())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmQuarterly", "F"));

        }        
    }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
         if("T".equals(req.getAppliesToPmSemiAnnual())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmSemiAnnual", "T"));

        } else if("F".equals(req.getAppliesToPmSemiAnnual())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmSemiAnnual", "F"));

        }           
    }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
          if("T".equals(req.getAppliesToPmAnnual())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmAnnual", "T"));

        } else if("F".equals(req.getAppliesToPmAnnual())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmAnnual", "F"));

        }       
    }
    if (req.getAttachmentGrpTemplate()!=0) {
        conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrpTemplate", req.getAttachmentGrpTemplate()));
       }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
          if("T".equals(req.getAppliesToPmWeekly())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmWeekly", "T"));

        } else if("F".equals(req.getAppliesToPmWeekly())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmWeekly", "F"));

        }        
    }
        
        
            if (req.getNegativeTolerance()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "negativeTolerance", req.getNegativeTolerance()));
            }
        
        
            if (req.getBilateralTolerance()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "bilateralTolerance", req.getBilateralTolerance()));
            } 
        
        
            if (req.getPositiveTolerance()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "positiveTolerance", req.getPositiveTolerance()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getMeasurementType())) {
             if("A".equals(req.getMeasurementType())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "measurementType", "A"));

        } else if("V".equals(req.getMeasurementType())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "measurementType", "V"));
        }        
    }
        
        if (!StringHelper.isNullorEmpty(req.getToleranceType())) {
            if("T".equals(req.getToleranceType())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "toleranceType", "T"));

        } else if("F".equals(req.getToleranceType())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "toleranceType", "F"));

        }       
    }
    if (!StringHelper.isNullorEmpty(req.getPreloadQtyType())) {
            if (req.getPreloadQtyType().contains("%") || req.getPreloadQtyType().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "preloadQtyType", req.getPreloadQtyType()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "preloadQtyType", req.getPreloadQtyType()));
            }
        }
        
        
            if (req.getNumberRowsPerPiece()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "numberRowsPerPiece", req.getNumberRowsPerPiece()));
            } 
            
        
            if (req.getAttachmentGrpViewable()!=0) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrpViewable", req.getAttachmentGrpViewable()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getGdtPrimary())) {
            if (req.getGdtPrimary().contains("%") || req.getGdtPrimary().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gdtPrimary", req.getGdtPrimary()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gdtPrimary", req.getGdtPrimary()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGdtDescription())) {
            if (req.getGdtDescription().contains("%") || req.getGdtDescription().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gdtDescription", req.getGdtDescription()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gdtDescription", req.getGdtDescription()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getToolNumbersRequired())) {
            if("T".equals(req.getToolNumbersRequired())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "toolNumbersRequired", "T"));

        } else if("F".equals(req.getToolNumbersRequired())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "toolNumbersRequired", "F"));

        }       
    }
        
        
            if (req.getMinimumNumberToolsRequired()!=null) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "minimumNumberToolsRequired", req.getMinimumNumberToolsRequired()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getAllowAttributeSpecs())) {
            if("T".equals(req.getAllowAttributeSpecs())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "allowAttributeSpecs", "T"));

        } else if("F".equals(req.getAllowAttributeSpecs())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "allowAttributeSpecs", "F"));
        }       
    }
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
           if("T".equals(req.getAppliesToPmUses())) {

            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmUses", "T"));

        } else if("F".equals(req.getAppliesToPmUses())) {
            conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmUses", "F"));
        }         
    }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmIntervals())) {
            if (req.getAppliesToPmIntervals().contains("%") || req.getAppliesToPmIntervals().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "appliesToPmIntervals", req.getAppliesToPmIntervals()));
            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "appliesToPmIntervals", req.getAppliesToPmIntervals()));
            }
        }
        
        
       if (req.getGtCommCritPk()!=null) {
           conditions.add(new QueryCondition(ConditionType.LIKE, "gtCommCritPk", req.getGtCommCritPk()));
       }
        
       conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        
        //cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtCommCritHist> list = queryList(GtCommCritHist.class, conditions, session);
        return list;

    }
   
   public GtCommCritHist getCommonCalibrationHist(String CritCode, List<String> businessUnits) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "critCode", CritCode));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        GtCommCritHist response = querySingle(GtCommCritHist.class, conditions);
        return response;
    }
    
   public void saveOrUpdateCommonCalibration(GtCommCritHist gtCommCritHist, boolean isNewRecord) throws Exception {
        Transaction tx = null;
        Session session = sessionFactory.openSession();
        try {
            tx = session.beginTransaction();
            tx.setTimeout(1000);
            if (isNewRecord) {
                // set RStatus?
                session.save(gtCommCritHist);
            } else {
                session.update(gtCommCritHist);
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
}
