/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;
import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Restrictions;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

/**
 *
 * @author pankaj
 */

@Repository(value="GtTypeDOA")
@Transactional
public class GtTypeDOA extends BaseDAO {
    
    @Autowired
    private SessionFactory sessionFactory;
/*    
    public List<GtType> getGtType(List<String>businessUnit,GtTypeRequestDTO req){
       
       Session session=sessionFactory.getCurrentSession();
       Criteria cr=session.createCriteria(GtType.class);
       if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                cr.add(Restrictions.like("gtype", req.getGtype()));
                
                
            } else {
                cr.add(Restrictions.eq("gtype", req.getGtype()));
            }
        }
       if (!StringHelper.isNullorEmpty(req.getGtypeDesc())) {
            if (req.getGtypeDesc().contains("%") || req.getGtypeDesc().contains("_")) {
                cr.add(Restrictions.like("gtypeDesc", req.getGtypeDesc()));
                
                
            } else {
                cr.add(Restrictions.eq("gtypeDesc", req.getGtypeDesc()));
            }
        }    
              
        if (req.getMaintScreen()!=null) {
                cr.add(Restrictions.like("maintScreen", req.getMaintScreen()));
            }
        
        if (req.getTypeOrder()!=null) {
                cr.add(Restrictions.like("typeOrder", req.getTypeOrder()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getLocValidate())) {
            if (req.getLocValidate().contains("%") || req.getLocValidate().contains("_")) {
                cr.add(Restrictions.like("locValidate", req.getLocValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("locValidate", req.getLocValidate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getCategoryValidate())) {
            if (req.getCategoryValidate().contains("%") || req.getCategoryValidate().contains("_")) {
                cr.add(Restrictions.like("categoryValidate", req.getCategoryValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("categoryValidate", req.getCategoryValidate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getRepairValidate())) {
            if (req.getRepairValidate().contains("%") || req.getRepairValidate().contains("_")) {
                cr.add(Restrictions.like("repairValidate", req.getRepairValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("repairValidate", req.getRepairValidate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getEmployeeValidate())) {
            if (req.getEmployeeValidate().contains("%") || req.getEmployeeValidate().contains("_")) {
                cr.add(Restrictions.like("employeeValidate", req.getEmployeeValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("employeeValidate", req.getEmployeeValidate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getCalDueConfig())) {
            if (req.getCalDueConfig().contains("%") || req.getCalDueConfig().contains("_")) {
                cr.add(Restrictions.like("calDueConfig", req.getCalDueConfig()));
                
                
            } else {
                cr.add(Restrictions.eq("calDueConfig", req.getCalDueConfig()));
            }
        }
        if (req.getDfltNumInvTrans()!=null) {
                cr.add(Restrictions.like("dfltNumInvTrans", req.getDfltNumInvTrans()));
            }
         if (!StringHelper.isNullorEmpty(req.getCalLabelPrint())) {
            if (req.getCalLabelPrint().contains("%") || req.getCalLabelPrint().contains("_")) {
                cr.add(Restrictions.like("calLabelPrint", req.getCalLabelPrint()));
                
                
            } else {
                cr.add(Restrictions.eq("calLabelPrint", req.getCalLabelPrint()));
            }
        }    
        if (!StringHelper.isNullorEmpty(req.getUsingNcTrace())) {
            if (req.getUsingNcTrace().contains("%") || req.getUsingNcTrace().contains("_")) {
                cr.add(Restrictions.like("usingNcTrace", req.getUsingNcTrace()));
                
                
            } else {
                cr.add(Restrictions.eq("usingNcTrace", req.getUsingNcTrace()));
            }
        } 
        if (!StringHelper.isNullorEmpty(req.getCalDueOnCkIn())) {
            if (req.getCalDueOnCkIn().contains("%") || req.getCalDueOnCkIn().contains("_")) {
                cr.add(Restrictions.like("calDueOnCkIn", req.getCalDueOnCkIn()));
                
                
            } else {
                cr.add(Restrictions.eq("calDueOnCkIn", req.getCalDueOnCkIn()));
            }
        }    
        if (!StringHelper.isNullorEmpty(req.getCalDueBfCkOut())) {
            if (req.getCalDueBfCkOut().contains("%") || req.getCalDueBfCkOut().contains("_")) {
                cr.add(Restrictions.like("calDueBfCkOut", req.getCalDueBfCkOut()));
                
                
            } else {
                cr.add(Restrictions.eq("calDueBfCkOut", req.getCalDueBfCkOut()));
            }
        }  
         if (req.getDfltNumDysCkO()!=null) {
                cr.add(Restrictions.like("dfltNumDysCkO", req.getDfltNumDysCkO()));
            }
        
        if (!StringHelper.isNullorEmpty(req.getWoValidate())) {
            if (req.getWoValidate().contains("%") || req.getWoValidate().contains("_")) {
                cr.add(Restrictions.like("woValidate", req.getWoValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("woValidate", req.getWoValidate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getEditCalEmployee())) {
            if (req.getEditCalEmployee().contains("%") || req.getEditCalEmployee().contains("_")) {
                cr.add(Restrictions.like("editCalEmployee", req.getEditCalEmployee()));
                
                
            } else {
                cr.add(Restrictions.eq("editCalEmployee", req.getEditCalEmployee()));
            }
        } 
        if (!StringHelper.isNullorEmpty(req.getSupValidate())) {
            if (req.getSupValidate().contains("%") || req.getSupValidate().contains("_")) {
                cr.add(Restrictions.like("supValidate", req.getSupValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("supValidate", req.getSupValidate()));
            }
        }  
         if (!StringHelper.isNullorEmpty(req.getPoValidate())) {
            if (req.getPoValidate().contains("%") || req.getPoValidate().contains("_")) {
                cr.add(Restrictions.like("poValidate", req.getPoValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("poValidate", req.getPoValidate()));
            }
        }  
         if (!StringHelper.isNullorEmpty(req.getAlwChkoutLtZero())) {
            if (req.getAlwChkoutLtZero().contains("%") || req.getAlwChkoutLtZero().contains("_")) {
                cr.add(Restrictions.like("alwChkoutLtZero", req.getAlwChkoutLtZero()));
                
                
            } else {
                cr.add(Restrictions.eq("alwChkoutLtZero", req.getAlwChkoutLtZero()));
            }
        }  
         if (!StringHelper.isNullorEmpty(req.getDefaultStockRoom())) {
            if (req.getDefaultStockRoom().contains("%") || req.getDefaultStockRoom().contains("_")) {
                cr.add(Restrictions.like("defaultStockRoom", req.getDefaultStockRoom()));
                
                
            } else {
                cr.add(Restrictions.eq("defaultStockRoom", req.getDefaultStockRoom()));
            }
        } 
         if (req.getTypeRev()!=0) {
                cr.add(Restrictions.like("typeRev", req.getTypeRev()));
            }
                  
         if (req.getRevDate()!=null) {
                cr.add(Restrictions.like("revDate", req.getRevDate()));
            }
         if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                cr.add(Restrictions.like("whoModified", req.getWhoModified()));
                
                
            } else {
                cr.add(Restrictions.eq("whoModified", req.getWhoModified()));
            }
        } 
         if (!StringHelper.isNullorEmpty(req.getAllowModDtTaken())) {
            if (req.getAllowModDtTaken().contains("%") || req.getAllowModDtTaken().contains("_")) {
                cr.add(Restrictions.like("allowModDtTaken", req.getAllowModDtTaken()));
                
                
            } else {
                cr.add(Restrictions.eq("allowModDtTaken", req.getAllowModDtTaken()));
            }
        } 
        if (!StringHelper.isNullorEmpty(req.getCalScreenDesc())) {
            if (req.getCalScreenDesc().contains("%") || req.getCalScreenDesc().contains("_")) {
                cr.add(Restrictions.like("calScreenDesc", req.getCalScreenDesc()));
                
                
            } else {
                cr.add(Restrictions.eq("calScreenDesc", req.getCalScreenDesc()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getLockCalStartdate())) {
            if (req.getLockCalStartdate().contains("%") || req.getLockCalStartdate().contains("_")) {
                cr.add(Restrictions.like("lockCalStartdate", req.getLockCalStartdate()));
                
                
            } else {
                cr.add(Restrictions.eq("lockCalStartdate", req.getLockCalStartdate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getLockCalDueMaint())) {
            if (req.getLockCalDueMaint().contains("%") || req.getLockCalDueMaint().contains("_")) {
                cr.add(Restrictions.like("lockCalDueMaint", req.getLockCalDueMaint()));
                
                
            } else {
                cr.add(Restrictions.eq("lockCalDueMaint", req.getLockCalDueMaint()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getLockCalDueRslt())) {
            if (req.getLockCalDueRslt().contains("%") || req.getLockCalDueRslt().contains("_")) {
                cr.add(Restrictions.like("lockCalDueRslt", req.getLockCalDueRslt()));
                
                
            } else {
                cr.add(Restrictions.eq("lockCalDueRslt", req.getLockCalDueRslt()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getLockNextCalDate())) {
            if (req.getLockNextCalDate().contains("%") || req.getLockNextCalDate().contains("_")) {
                cr.add(Restrictions.like("lockNextCalDate", req.getLockNextCalDate()));
                
                
            } else {
                cr.add(Restrictions.eq("lockNextCalDate", req.getLockNextCalDate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getCalStdValidate())) {
            if (req.getCalStdValidate().contains("%") || req.getCalStdValidate().contains("_")) {
                cr.add(Restrictions.like("calStdValidate", req.getCalStdValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("calStdValidate", req.getCalStdValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getIssuedToValidate())) {
            if (req.getIssuedToValidate().contains("%") || req.getIssuedToValidate().contains("_")) {
                cr.add(Restrictions.like("issuedToValidate", req.getIssuedToValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("issuedToValidate", req.getIssuedToValidate()));
            }
        }  
        if (!StringHelper.isNullorEmpty(req.getReqResultText())) {
            if (req.getReqResultText().contains("%") || req.getReqResultText().contains("_")) {
                cr.add(Restrictions.like("reqResultText", req.getReqResultText()));
                
                
            } else {
                cr.add(Restrictions.eq("reqResultText", req.getReqResultText()));
            }
        } 
        if (!StringHelper.isNullorEmpty(req.getStatusRequired())) {
            if (req.getStatusRequired().contains("%") || req.getStatusRequired().contains("_")) {
                cr.add(Restrictions.like("statusRequired", req.getStatusRequired()));
                
                
            } else {
                cr.add(Restrictions.eq("statusRequired", req.getStatusRequired()));
            }
        }  
         
        if (req.getGtGoodDays()!=null) {
                cr.add(Restrictions.like("gtGoodDays", req.getGtGoodDays()));
            }
        if (req.getGtBadDays()!=null) {
                cr.add(Restrictions.like("gtBadDays", req.getGtBadDays()));
            }
        
        if (req.getEscNotifyCalib()!=null) {
                cr.add(Restrictions.like("escNotifyCalib", req.getEscNotifyCalib()));
            }
        if (req.getEscOverdueCalib()!=null) {
                cr.add(Restrictions.like("escOverdueCalib", req.getEscOverdueCalib()));
            }
        if (req.getEscNotifyCalib()!=null) {
                cr.add(Restrictions.like("escNotifyTran", req.getEscNotifyCalib()));
            }
        if (req.getEscOverdueTran()!=null) {
                cr.add(Restrictions.like("escOverdueTran", req.getEscOverdueTran()));
            }
        if (!StringHelper.isNullorEmpty(req.getPnValidate())) {
            if (req.getPnValidate().contains("%") || req.getPnValidate().contains("_")) {
                cr.add(Restrictions.like("pnValidate", req.getPnValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("pnValidate", req.getPnValidate()));
            }
        }  
        
        if (req.getEscOverdueTran()!=null) {
                cr.add(Restrictions.like("escOverdueTran", req.getEscOverdueTran()));
            }
        
        
    }
    */
}
