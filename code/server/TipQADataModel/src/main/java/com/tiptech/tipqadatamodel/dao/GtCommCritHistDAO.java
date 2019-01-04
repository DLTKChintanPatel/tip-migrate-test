/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtCommCritHist;
import com.tiptech.tipqadatamodel.dto.GtCommCritHistRequestDTO;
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
 * @author Pankaj
 */
@Repository(value="GtCommCritHistDAO")
@Transactional
public class GtCommCritHistDAO extends BaseDAO{
   @Autowired
    private SessionFactory sessionFactory;
   
   public List<GtCommCritHist> getCommonCalibrationHist (List<String> businessUnits, GtCommCritHistRequestDTO req) {

        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCritHist.class);
      
            if (req.getCritSn() != 0) {
                cr.add(Restrictions.like("critSn", req.getCritSn()));
            }
    
        if (!StringHelper.isNullorEmpty(req.getCritCode())) {
            if (req.getCritCode().contains("%") || req.getCritCode().contains("_")) {
                cr.add(Restrictions.like("critCode", req.getCritCode()));
            } else {
                cr.add(Restrictions.eq("critCode", req.getCritCode()));
            }
        }
        
         
            if (req.getCritRev()!=0) {
                cr.add(Restrictions.like("critRev", req.getCritRev()));
            } 
         
          if (!StringHelper.isNullorEmpty(req.getCritDesc())) {
            if (req.getCritDesc().contains("%") || req.getCritDesc().contains("_")) {
                cr.add(Restrictions.like("critDesc", req.getCritDesc()));
            } else {
                cr.add(Restrictions.eq("critDesc", req.getCritDesc()));
            }
        }
          if(!StringHelper.isNullorEmpty(req.getMeasurementReq())){
           if("T".equals(req.getMeasurementReq())) {

            cr.add(Restrictions.eq("measurementReq", "T"));

        } else if("F".equals(req.getMeasurementReq())) {

            cr.add(Restrictions.eq("measurementReq", "F"));

        }
      }           
       if (!StringHelper.isNullorEmpty(req.getAlwNumValues())) {
            
            if("T".equals(req.getAlwNumValues())) {

            cr.add(Restrictions.eq("alwNumValues", "T"));

        } else if("F".equals(req.getAlwNumValues())) {
            cr.add(Restrictions.eq("alwNumValues", "F"));

        }
             
    }
             
            if (req.getCritDate()!=null) {
                cr.add(Restrictions.like("CritDate", req.getCritDate()));
            } 
              if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                cr.add(Restrictions.like("whoModified", req.getWhoModified()));
            } else {
                cr.add(Restrictions.eq("whoModified", req.getWhoModified()));
            }
        }
              
       
            if (req.getSpecMin()!=null) {
                cr.add(Restrictions.like("specMin", req.getSpecMin()));
            } 
        
        
            if (req.getSpecMax()!=null) {
                cr.add(Restrictions.like("specMax", req.getSpecMax()));
            } 
        
        
            if (req.getTarget()!=null) {
                cr.add(Restrictions.like("target", req.getTarget()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getNewArticle())) {
            
            if("T".equals(req.getNewArticle())) {

            cr.add(Restrictions.eq("newArticle", "T"));

        } else if("F".equals(req.getNewArticle())) {
            cr.add(Restrictions.eq("newArticle", "F"));

        }
    }
        
        if (!StringHelper.isNullorEmpty(req.getCalArticle())) {
            
              if("T".equals(req.getCalArticle())) {

            cr.add(Restrictions.eq("calArticle", "T"));

        } else if("F".equals(req.getCalArticle())) {
            cr.add(Restrictions.eq("calArticle", "F"));

        }
    }
        
       
            if (req.getInstMtsn()!=null) {
                cr.add(Restrictions.like("instMtsn", req.getInstMtsn()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getSkillLevel())) {
            if (req.getSkillLevel().contains("%") || req.getSkillLevel().contains("_")) {
                cr.add(Restrictions.like("skillLevel", req.getSkillLevel()));
            } else {
                cr.add(Restrictions.eq("skillLevel", req.getSkillLevel()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getClassification())) {
            if (req.getClassification().contains("%") || req.getClassification().contains("_")) {
                cr.add(Restrictions.like("classification", req.getClassification()));
            } else {
                cr.add(Restrictions.eq("classification", req.getClassification()));
            }
        }
        
       
            if (req.getAttachmentGrp()!=0) {
                cr.add(Restrictions.like("attachmentGrp", req.getAttachmentGrp()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getPassFailRequired())) {
                      
              if("T".equals(req.getPassFailRequired())) {

            cr.add(Restrictions.eq("passFailRequired", "T"));

        } else if("F".equals(req.getPassFailRequired())) {
            cr.add(Restrictions.eq("passFailRequired", "F"));

        }     
    }
        
        if (!StringHelper.isNullorEmpty(req.getUnits2())) {
            if (req.getUnits2().contains("%") || req.getUnits2().contains("_")) {
                cr.add(Restrictions.like("units2", req.getUnits2()));
            } else {
                cr.add(Restrictions.eq("units2", req.getUnits2()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmNewArticle())) {
            if("T".equals(req.getAppliesToPmNewArticle())) {

            cr.add(Restrictions.eq("appliesToPmNewArticle", "T"));

        } else if("F".equals(req.getAppliesToPmNewArticle())) {
            cr.add(Restrictions.eq("appliesToPmNewArticle", "F"));

        }     
    }
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmMonthly())) {
         if("T".equals(req.getAppliesToPmMonthly())) {

            cr.add(Restrictions.eq("appliesToPmMonthly", "T"));

        } else if("F".equals(req.getAppliesToPmMonthly())) {
            cr.add(Restrictions.eq("appliesToPmMonthly", "F"));

        }         
    }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmQuarterly())) {
            if("T".equals(req.getAppliesToPmQuarterly())) {

            cr.add(Restrictions.eq("appliesToPmQuarterly", "T"));

        } else if("F".equals(req.getAppliesToPmQuarterly())) {
            cr.add(Restrictions.eq("appliesToPmQuarterly", "F"));

        }        
    }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmSemiAnnual())) {
         if("T".equals(req.getAppliesToPmSemiAnnual())) {

            cr.add(Restrictions.eq("appliesToPmSemiAnnual", "T"));

        } else if("F".equals(req.getAppliesToPmSemiAnnual())) {
            cr.add(Restrictions.eq("appliesToPmSemiAnnual", "F"));

        }           
    }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmAnnual())) {
          if("T".equals(req.getAppliesToPmAnnual())) {

            cr.add(Restrictions.eq("appliesToPmAnnual", "T"));

        } else if("F".equals(req.getAppliesToPmAnnual())) {
            cr.add(Restrictions.eq("appliesToPmAnnual", "F"));

        }       
    }
    if (req.getAttachmentGrpTemplate()!=0) {
         cr.add(Restrictions.like("attachmentGrpTemplate", req.getAttachmentGrpTemplate()));
       }
        
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmWeekly())) {
          if("T".equals(req.getAppliesToPmWeekly())) {

            cr.add(Restrictions.eq("appliesToPmWeekly", "T"));

        } else if("F".equals(req.getAppliesToPmWeekly())) {
            cr.add(Restrictions.eq("appliesToPmWeekly", "F"));

        }        
    }
        
        
            if (req.getNegativeTolerance()!=null) {
                cr.add(Restrictions.like("negativeTolerance", req.getNegativeTolerance()));
            }
        
        
            if (req.getBilateralTolerance()!=null) {
                cr.add(Restrictions.like("bilateralTolerance", req.getBilateralTolerance()));
            } 
        
        
            if (req.getPositiveTolerance()!=null) {
                cr.add(Restrictions.like("positiveTolerance", req.getPositiveTolerance()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getMeasurementType())) {
             if("A".equals(req.getMeasurementType())) {

            cr.add(Restrictions.eq("measurementType", "A"));

        } else if("V".equals(req.getMeasurementType())) {
            cr.add(Restrictions.eq("measurementType", "V"));
        }        
    }
        
        if (!StringHelper.isNullorEmpty(req.getToleranceType())) {
            if("T".equals(req.getToleranceType())) {

            cr.add(Restrictions.eq("toleranceType", "T"));

        } else if("F".equals(req.getToleranceType())) {
            cr.add(Restrictions.eq("toleranceType", "F"));

        }       
    }
    if (!StringHelper.isNullorEmpty(req.getPreloadQtyType())) {
            if (req.getPreloadQtyType().contains("%") || req.getPreloadQtyType().contains("_")) {
                cr.add(Restrictions.like("preloadQtyType", req.getPreloadQtyType()));
            } else {
                cr.add(Restrictions.eq("preloadQtyType", req.getPreloadQtyType()));
            }
        }
        
        
            if (req.getNumberRowsPerPiece()!=null) {
                cr.add(Restrictions.like("numberRowsPerPiece", req.getNumberRowsPerPiece()));
            } 
            
        
            if (req.getAttachmentGrpViewable()!=0) {
                cr.add(Restrictions.like("attachmentGrpViewable", req.getAttachmentGrpViewable()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getGdtPrimary())) {
            if (req.getGdtPrimary().contains("%") || req.getGdtPrimary().contains("_")) {
                cr.add(Restrictions.like("gdtPrimary", req.getGdtPrimary()));
            } else {
                cr.add(Restrictions.eq("gdtPrimary", req.getGdtPrimary()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getGdtDescription())) {
            if (req.getGdtDescription().contains("%") || req.getGdtDescription().contains("_")) {
                cr.add(Restrictions.like("gdtDescription", req.getGdtDescription()));
            } else {
                cr.add(Restrictions.eq("gdtDescription", req.getGdtDescription()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getToolNumbersRequired())) {
            if("T".equals(req.getToolNumbersRequired())) {

            cr.add(Restrictions.eq("toolNumbersRequired", "T"));

        } else if("F".equals(req.getToolNumbersRequired())) {
            cr.add(Restrictions.eq("toolNumbersRequired", "F"));

        }       
    }
        
        
            if (req.getMinimumNumberToolsRequired()!=null) {
                cr.add(Restrictions.like("minimumNumberToolsRequired", req.getMinimumNumberToolsRequired()));
            } 
        
        if (!StringHelper.isNullorEmpty(req.getAllowAttributeSpecs())) {
            if("T".equals(req.getAllowAttributeSpecs())) {

            cr.add(Restrictions.eq("allowAttributeSpecs", "T"));

        } else if("F".equals(req.getAllowAttributeSpecs())) {
            cr.add(Restrictions.eq("allowAttributeSpecs", "F"));
        }       
    }
    if (!StringHelper.isNullorEmpty(req.getAppliesToPmUses())) {
           if("T".equals(req.getAppliesToPmUses())) {

            cr.add(Restrictions.eq("appliesToPmUses", "T"));

        } else if("F".equals(req.getAppliesToPmUses())) {
            cr.add(Restrictions.eq("appliesToPmUses", "F"));
        }         
    }
        
        if (!StringHelper.isNullorEmpty(req.getAppliesToPmIntervals())) {
            if (req.getAppliesToPmIntervals().contains("%") || req.getAppliesToPmIntervals().contains("_")) {
                cr.add(Restrictions.like("appliesToPmIntervals", req.getAppliesToPmIntervals()));
            } else {
                cr.add(Restrictions.eq("appliesToPmIntervals", req.getAppliesToPmIntervals()));
            }
        }
        
        
       if (req.getGtCommCritPk()!=null) {
               cr.add(Restrictions.like("gtCommCritPk", req.getGtCommCritPk()));
          } 
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        
        //cr.add(Restrictions.eq("RStatus", "A"));
        
        List<GtCommCritHist> list = cr.list();
        return list;

    }
   
   public GtCommCritHist getCommonCalibrationHist(String CritCode, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtCommCritHist.class);
        cr.add(Restrictions.eq("critCode", CritCode));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        GtCommCritHist response = (GtCommCritHist) cr.uniqueResult();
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
