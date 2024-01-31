// LINT_TAG 116A0727B0E248124ABA8B8048CA60B1B9F732AEC83E3801F292D08C67197115
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dao;

import com.tiptech.tipqadatamodel.domain.AcGtAccess;
import com.tiptech.tipqadatamodel.domain.GtPwadmin;
import com.tiptech.tipqadatamodel.domain.GtType;
import com.tiptech.tipqadatamodel.domain.GtTypeExtHist;
import com.tiptech.tipqadatamodel.domain.GtTypeHist;
import com.tiptech.tipqadatamodel.domain.ZNextId;
import com.tiptech.tipqadatamodel.dto.GtTypeRequestDTO;
import com.tiptech.tipqadatamodel.dto.RecordIdentityInfo;
import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.ArrayList;
import java.util.Date;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.hibernate.Criteria;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.hibernate.criterion.Order;
import org.hibernate.criterion.Restrictions;
import org.hibernate.query.NativeQuery;
import static org.springframework.beans.BeanUtils.copyProperties;

import org.hibernate.type.StandardBasicTypes;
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
    private UtilDAO utilDAO;
    
    @Autowired
    private SessionFactory sessionFactory;
    
    public List<String> getGtypeList(List<String> buList) {
        String sql = "SELECT GTYPE from GT_TYPE WHERE BUSINESS_UNIT IN ( :buList )";
        
        Session session=sessionFactory.getCurrentSession();
        
        NativeQuery query = session.createNativeQuery(sql);
        query.setParameterList("buList", buList);
        
        List<String> queryResult = query.list();
        if(queryResult == null) {
            queryResult = new ArrayList<>();
        }
        
        return queryResult;
    }
    
    public List<GtType> getGtType(List<String> businessUnits,GtTypeRequestDTO req){
       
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
        
        if (!StringHelper.isNullorEmpty(req.getStatusValidate())) {
            if (req.getStatusValidate().contains("%") || req.getStatusValidate().contains("_")) {
                cr.add(Restrictions.like("statusValidate", req.getStatusValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("statusValidate", req.getStatusValidate()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getProcedureValidate())) {
            if (req.getProcedureValidate().contains("%") || req.getProcedureValidate().contains("_")) {
                cr.add(Restrictions.like("procedureValidate", req.getProcedureValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("procedureValidate", req.getProcedureValidate()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getReqPassFail())) {
            if (req.getReqPassFail().contains("%") || req.getReqPassFail().contains("_")) {
                cr.add(Restrictions.like("reqPassFail", req.getReqPassFail()));
                
                
            } else {
                cr.add(Restrictions.eq("statusValidate", req.getReqPassFail()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getEditCompleteDate())) {
            if (req.getEditCompleteDate().contains("%") || req.getEditCompleteDate().contains("_")) {
                cr.add(Restrictions.like("editCompleteDate", req.getEditCompleteDate()));
                
                
            } else {
                cr.add(Restrictions.eq("editCompleteDate", req.getEditCompleteDate()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getTransOutCaldue())) {
            if (req.getTransOutCaldue().contains("%") || req.getTransOutCaldue().contains("_")) {
                cr.add(Restrictions.like("transOutCaldue", req.getTransOutCaldue()));
                
                
            } else {
                cr.add(Restrictions.eq("transOutCaldue", req.getTransOutCaldue()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getChkOutVCaldue())) {
            if (req.getChkOutVCaldue().contains("%") || req.getChkOutVCaldue().contains("_")) {
                cr.add(Restrictions.like("chkOutVCaldue", req.getChkOutVCaldue()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutVCaldue", req.getChkOutVCaldue()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getCalDueReq())) {
            if (req.getCalDueReq().contains("%") || req.getCalDueReq().contains("_")) {
                cr.add(Restrictions.like("calDueReq", req.getCalDueReq()));
                
                
            } else {
                cr.add(Restrictions.eq("calDueReq", req.getCalDueReq()));
            }
        }
        
        if (!StringHelper.isNullorEmpty(req.getCertificateReq())) {
            if (req.getCertificateReq().contains("%") || req.getCertificateReq().contains("_")) {
                cr.add(Restrictions.like("certificateReq", req.getCertificateReq()));
                
                
            } else {
                cr.add(Restrictions.eq("certificateReq", req.getCertificateReq()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolClassValidate())) {
            if (req.getToolClassValidate().contains("%") || req.getToolClassValidate().contains("_")) {
                cr.add(Restrictions.like("toolClassValidate", req.getToolClassValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("toolClassValidate", req.getToolClassValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyCodeValidate())) {
            if (req.getFedSupplyCodeValidate().contains("%") || req.getFedSupplyCodeValidate().contains("_")) {
                cr.add(Restrictions.like("fedSupplyCodeValidate", req.getFedSupplyCodeValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("fedSupplyCodeValidate", req.getFedSupplyCodeValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyClassValidate())) {
            if (req.getFedSupplyClassValidate().contains("%") || req.getFedSupplyClassValidate().contains("_")) {
                cr.add(Restrictions.like("fedSupplyClassValidate", req.getFedSupplyClassValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("fedSupplyClassValidate", req.getFedSupplyClassValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAllowNullDateOfReturn())) {
            if (req.getAllowNullDateOfReturn().contains("%") || req.getAllowNullDateOfReturn().contains("_")) {
                cr.add(Restrictions.like("allowNullDateOfReturn", req.getAllowNullDateOfReturn()));
                
                
            } else {
                cr.add(Restrictions.eq("allowNullDateOfReturn", req.getAllowNullDateOfReturn()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitEmployee())) {
            if (req.getWarnIfToolKitEmployee().contains("%") || req.getWarnIfToolKitEmployee().contains("_")) {
                cr.add(Restrictions.like("warnIfToolKitEmployee", req.getWarnIfToolKitEmployee()));
                
                
            } else {
                cr.add(Restrictions.eq("warnIfToolKitEmployee", req.getWarnIfToolKitEmployee()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitSupplier())) {
            if (req.getWarnIfToolKitSupplier().contains("%") || req.getWarnIfToolKitSupplier().contains("_")) {
                cr.add(Restrictions.like("warnIfToolKitSupplier", req.getWarnIfToolKitSupplier()));
                
                
            } else {
                cr.add(Restrictions.eq("warnIfToolKitSupplier", req.getWarnIfToolKitSupplier()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitTransfer())) {
            if (req.getWarnIfToolKitTransfer().contains("%") || req.getWarnIfToolKitTransfer().contains("_")) {
                cr.add(Restrictions.like("warnIfToolKitTransfer", req.getWarnIfToolKitTransfer()));
                
                
            } else {
                cr.add(Restrictions.eq("warnIfToolKitTransfer", req.getWarnIfToolKitTransfer()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnDeletingCheckedOut())) {
            if (req.getWarnDeletingCheckedOut().contains("%") || req.getWarnDeletingCheckedOut().contains("_")) {
                cr.add(Restrictions.like("warnDeletingCheckedOut", req.getWarnDeletingCheckedOut()));
                
                
            } else {
                cr.add(Restrictions.eq("warnDeletingCheckedOut", req.getWarnDeletingCheckedOut()));
            }
        }
        if (req.getCommentsMtsn()!=null) {
                cr.add(Restrictions.like("commentsMtsn", req.getCommentsMtsn()));
            }
        if (req.getAttachmentGrp()!=0) {
                cr.add(Restrictions.like("attachmentGrp", req.getAttachmentGrp()));
            }

        if (!StringHelper.isNullorEmpty(req.getManufacturerValidate())) {
            if (req.getManufacturerValidate().contains("%") || req.getManufacturerValidate().contains("_")) {
                cr.add(Restrictions.like("manufacturerValidate", req.getManufacturerValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("manufacturerValidate", req.getManufacturerValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEmployeeValidateTrans())) {
            if (req.getEmployeeValidateTrans().contains("%") || req.getEmployeeValidateTrans().contains("_")) {
                cr.add(Restrictions.like("employeeValidateTrans", req.getEmployeeValidateTrans()));
                
                
            } else {
                cr.add(Restrictions.eq("employeeValidateTrans", req.getEmployeeValidateTrans()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPromptPasswd())) {
            if (req.getPromptPasswd().contains("%") || req.getPromptPasswd().contains("_")) {
                cr.add(Restrictions.like("promptPasswd", req.getPromptPasswd()));
                
                
            } else {
                cr.add(Restrictions.eq("promptPasswd", req.getPromptPasswd()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReqNcCalComplete())) {
            if (req.getReqNcCalComplete().contains("%") || req.getReqNcCalComplete().contains("_")) {
                cr.add(Restrictions.like("reqNcCalComplete", req.getReqNcCalComplete()));
                
                
            } else {
                cr.add(Restrictions.eq("reqNcCalComplete", req.getReqNcCalComplete()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReqNcClsCalComplete())) {
            if (req.getReqNcClsCalComplete().contains("%") || req.getReqNcClsCalComplete().contains("_")) {
                cr.add(Restrictions.like("reqNcClsCalComplete", req.getReqNcClsCalComplete()));
                
                
            } else {
                cr.add(Restrictions.eq("reqNcClsCalComplete", req.getReqNcClsCalComplete()));
            }
        }
        if (req.getEscNotifyPm()!=null) {
                cr.add(Restrictions.like("escNotifyPm", req.getEscNotifyPm()));
            }
        if (req.getEscOverduePm()!=null) {
                cr.add(Restrictions.like("escOverduePm", req.getEscOverduePm()));
            }
        if (!StringHelper.isNullorEmpty(req.getClearCalEscDue())) {
            if (req.getClearCalEscDue().contains("%") || req.getClearCalEscDue().contains("_")) {
                cr.add(Restrictions.like("clearCalEscDue", req.getClearCalEscDue()));
                
                
            } else {
                cr.add(Restrictions.eq("clearCalEscDue", req.getClearCalEscDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getClearTransEscDue())) {
            if (req.getClearTransEscDue().contains("%") || req.getClearTransEscDue().contains("_")) {
                cr.add(Restrictions.like("clearTransEscDue", req.getClearTransEscDue()));
                
                
            } else {
                cr.add(Restrictions.eq("clearTransEscDue", req.getClearTransEscDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPmDueBfCkOut())) {
            if (req.getPmDueBfCkOut().contains("%") || req.getPmDueBfCkOut().contains("_")) {
                cr.add(Restrictions.like("pmDueBfCkOut", req.getPmDueBfCkOut()));
                
                
            } else {
                cr.add(Restrictions.eq("pmDueBfCkOut", req.getPmDueBfCkOut()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutVPmdue())) {
            if (req.getChkOutVPmdue().contains("%") || req.getChkOutVPmdue().contains("_")) {
                cr.add(Restrictions.like("chkOutVPmdue", req.getChkOutVPmdue()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutVPmdue", req.getChkOutVPmdue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getTransOutPmdue())) {
            if (req.getTransOutPmdue().contains("%") || req.getTransOutPmdue().contains("_")) {
                cr.add(Restrictions.like("transOutPmdue", req.getTransOutPmdue()));
                
                
            } else {
                cr.add(Restrictions.eq("transOutPmdue", req.getTransOutPmdue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPmDueOnCkIn())) {
            if (req.getPmDueOnCkIn().contains("%") || req.getPmDueOnCkIn().contains("_")) {
                cr.add(Restrictions.like("pmDueOnCkIn", req.getPmDueOnCkIn()));
                
                
            } else {
                cr.add(Restrictions.eq("pmDueOnCkIn", req.getPmDueOnCkIn()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolMfgOnly())) {
            if (req.getToolMfgOnly().contains("%") || req.getToolMfgOnly().contains("_")) {
                cr.add(Restrictions.like("toolMfgOnly", req.getToolMfgOnly()));
                
                
            } else {
                cr.add(Restrictions.eq("toolMfgOnly", req.getToolMfgOnly()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolFamily())) {
            if (req.getToolFamily().contains("%") || req.getToolFamily().contains("_")) {
                cr.add(Restrictions.like("toolFamily", req.getToolFamily()));
                
                
            } else {
                cr.add(Restrictions.eq("toolFamily", req.getToolFamily()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolFamilyValidate())) {
            if (req.getToolFamilyValidate().contains("%") || req.getToolFamilyValidate().contains("_")) {
                cr.add(Restrictions.like("toolFamilyValidate", req.getToolFamilyValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("toolFamilyValidate", req.getToolFamilyValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolNumbersEntered())) {
            if (req.getToolNumbersEntered().contains("%") || req.getToolNumbersEntered().contains("_")) {
                cr.add(Restrictions.like("toolNumbersEntered", req.getToolNumbersEntered()));
                
                
            } else {
                cr.add(Restrictions.eq("toolNumbersEntered", req.getToolNumbersEntered()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAlwPartialTstStationTrans())) {
            if (req.getAlwPartialTstStationTrans().contains("%") || req.getAlwPartialTstStationTrans().contains("_")) {
                cr.add(Restrictions.like("alwPartialTstStationTrans", req.getAlwPartialTstStationTrans()));
                
                
            } else {
                cr.add(Restrictions.eq("alwPartialTstStationTrans", req.getAlwPartialTstStationTrans()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getSendWarnDirectToEscid())) {
            if (req.getSendWarnDirectToEscid().contains("%") || req.getSendWarnDirectToEscid().contains("_")) {
                cr.add(Restrictions.like("sendWarnDirectToEscid", req.getSendWarnDirectToEscid()));
                
                
            } else {
                cr.add(Restrictions.eq("sendWarnDirectToEscid", req.getSendWarnDirectToEscid()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalculateToolUsage())) {
            if (req.getCalculateToolUsage().contains("%") || req.getCalculateToolUsage().contains("_")) {
                cr.add(Restrictions.like("calculateToolUsage", req.getCalculateToolUsage()));
                
                
            } else {
                cr.add(Restrictions.eq("calculateToolUsage", req.getCalculateToolUsage()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockInDateCompleted())) {
            if (req.getLockInDateCompleted().contains("%") || req.getLockInDateCompleted().contains("_")) {
                cr.add(Restrictions.like("lockInDateCompleted", req.getLockInDateCompleted()));
                
                
            } else {
                cr.add(Restrictions.eq("lockInDateCompleted", req.getLockInDateCompleted()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockCalDueInSup())) {
            if (req.getLockCalDueInSup().contains("%") || req.getLockCalDueInSup().contains("_")) {
                cr.add(Restrictions.like("lockCalDueInSup", req.getLockCalDueInSup()));
                
                
            } else {
                cr.add(Restrictions.eq("lockCalDueInSup", req.getLockCalDueInSup()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalDueOnRecalcStatus())) {
            if (req.getCalDueOnRecalcStatus().contains("%") || req.getCalDueOnRecalcStatus().contains("_")) {
                cr.add(Restrictions.like("calDueOnRecalcStatus", req.getCalDueOnRecalcStatus()));
                
                
            } else {
                cr.add(Restrictions.eq("calDueOnRecalcStatus", req.getCalDueOnRecalcStatus()));
            }
        }
        if (req.getCertReportMtsn()!=null) {
                cr.add(Restrictions.like("certReportMtsn", req.getCertReportMtsn()));
            }
        if (!StringHelper.isNullorEmpty(req.getGageValidate())) {
            if (req.getGageValidate().contains("%") || req.getGageValidate().contains("_")) {
                cr.add(Restrictions.like("gageValidate", req.getGageValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("gageValidate", req.getGageValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAlwRecToolIfCalFail())) {
            if (req.getAlwRecToolIfCalFail().contains("%") || req.getAlwRecToolIfCalFail().contains("_")) {
                cr.add(Restrictions.like("alwRecToolIfCalFail", req.getAlwRecToolIfCalFail()));
                
                
            } else {
                cr.add(Restrictions.eq("alwRecToolIfCalFail", req.getAlwRecToolIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutIfCalFail())) {
            if (req.getChkOutIfCalFail().contains("%") || req.getChkOutIfCalFail().contains("_")) {
                cr.add(Restrictions.like("chkOutIfCalFail", req.getChkOutIfCalFail()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutIfCalFail", req.getChkOutIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutVIfCalFail())) {
            if (req.getChkOutVIfCalFail().contains("%") || req.getChkOutVIfCalFail().contains("_")) {
                cr.add(Restrictions.like("chkOutVIfCalFail", req.getChkOutVIfCalFail()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutVIfCalFail", req.getChkOutVIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getTransOutIfCalFail())) {
            if (req.getTransOutIfCalFail().contains("%") || req.getTransOutIfCalFail().contains("_")) {
                cr.add(Restrictions.like("transOutIfCalFail", req.getTransOutIfCalFail()));
                
                
            } else {
                cr.add(Restrictions.eq("transOutIfCalFail", req.getTransOutIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getHidePropertyRecordTab())) {
            if (req.getHidePropertyRecordTab().contains("%") || req.getHidePropertyRecordTab().contains("_")) {
                cr.add(Restrictions.like("hidePropertyRecordTab", req.getHidePropertyRecordTab()));
                
                
            } else {
                cr.add(Restrictions.eq("hidePropertyRecordTab", req.getHidePropertyRecordTab()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAutoSequenceToolnumbers())) {
            if (req.getAutoSequenceToolnumbers().contains("%") || req.getAutoSequenceToolnumbers().contains("_")) {
                cr.add(Restrictions.like("autoSequenceToolnumbers", req.getAutoSequenceToolnumbers()));
                
                
            } else {
                cr.add(Restrictions.eq("autoSequenceToolnumbers", req.getAutoSequenceToolnumbers()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getForceAutoSequenceUse())) {
            if (req.getForceAutoSequenceUse().contains("%") || req.getForceAutoSequenceUse().contains("_")) {
                cr.add(Restrictions.like("forceAutoSequenceUse", req.getForceAutoSequenceUse()));
                
                
            } else {
                cr.add(Restrictions.eq("forceAutoSequenceUse", req.getForceAutoSequenceUse()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getSendProgramNotification())) {
            if (req.getSendProgramNotification().contains("%") || req.getSendProgramNotification().contains("_")) {
                cr.add(Restrictions.like("sendProgramNotification", req.getSendProgramNotification()));
                
                
            } else {
                cr.add(Restrictions.eq("sendProgramNotification", req.getSendProgramNotification()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolNumPrefix())) {
            if (req.getToolNumPrefix().contains("%") || req.getToolNumPrefix().contains("_")) {
                cr.add(Restrictions.like("toolNumPrefix", req.getToolNumPrefix()));
                
                
            } else {
                cr.add(Restrictions.eq("toolNumPrefix", req.getToolNumPrefix()));
            }
        }
        if (req.getToolNumIndex()!=0) {
                cr.add(Restrictions.like("toolNumIndex", req.getToolNumIndex()));
            }
        if (!StringHelper.isNullorEmpty(req.getChkOutCustomerCalDue())) {
            if (req.getChkOutCustomerCalDue().contains("%") || req.getChkOutCustomerCalDue().contains("_")) {
                cr.add(Restrictions.like("chkOutCustomerCalDue", req.getChkOutCustomerCalDue()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutCustomerCalDue", req.getChkOutCustomerCalDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutCustIfCalFail())) {
            if (req.getChkOutCustIfCalFail().contains("%") || req.getChkOutCustIfCalFail().contains("_")) {
                cr.add(Restrictions.like("chkOutCustIfCalFail", req.getChkOutCustIfCalFail()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutCustIfCalFail", req.getChkOutCustIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutCustomerPmDue())) {
            if (req.getChkOutCustomerPmDue().contains("%") || req.getChkOutCustomerPmDue().contains("_")) {
                cr.add(Restrictions.like("chkOutCustomerPmDue", req.getChkOutCustomerPmDue()));
                
                
            } else {
                cr.add(Restrictions.eq("chkOutCustomerPmDue", req.getChkOutCustomerPmDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitCustomer())) {
            if (req.getWarnIfToolKitCustomer().contains("%") || req.getWarnIfToolKitCustomer().contains("_")) {
                cr.add(Restrictions.like("warnIfToolKitCustomer", req.getWarnIfToolKitCustomer()));
                
                
            } else {
                cr.add(Restrictions.eq("warnIfToolKitCustomer", req.getWarnIfToolKitCustomer()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalcCalibFreqEndOfMonth())) {
            if (req.getCalcCalibFreqEndOfMonth().contains("%") || req.getCalcCalibFreqEndOfMonth().contains("_")) {
                cr.add(Restrictions.like("calcCalibFreqEndOfMonth", req.getCalcCalibFreqEndOfMonth()));
                
                
            } else {
                cr.add(Restrictions.eq("calcCalibFreqEndOfMonth", req.getCalcCalibFreqEndOfMonth()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getContractValidate())) {
            if (req.getContractValidate().contains("%") || req.getContractValidate().contains("_")) {
                cr.add(Restrictions.like("contractValidate", req.getContractValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("contractValidate", req.getContractValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getProjectValidate())) {
            if (req.getProjectValidate().contains("%") || req.getProjectValidate().contains("_")) {
                cr.add(Restrictions.like("projectValidate", req.getProjectValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("projectValidate", req.getProjectValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEditProject())) {
            if (req.getEditProject().contains("%") || req.getEditProject().contains("_")) {
                cr.add(Restrictions.like("editProject", req.getEditProject()));
                
                
            } else {
                cr.add(Restrictions.eq("editProject", req.getEditProject()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEditContract())) {
            if (req.getEditContract().contains("%") || req.getEditContract().contains("_")) {
                cr.add(Restrictions.like("editContract", req.getEditContract()));
                
                
            } else {
                cr.add(Restrictions.eq("editContract", req.getEditContract()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getUseProjectToProgram())) {
            if (req.getUseProjectToProgram().contains("%") || req.getUseProjectToProgram().contains("_")) {
                cr.add(Restrictions.like("useProjectToProgram", req.getUseProjectToProgram()));
                
                
            } else {
                cr.add(Restrictions.eq("useProjectToProgram", req.getUseProjectToProgram()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCompletedByValidate())) {
            if (req.getCompletedByValidate().contains("%") || req.getCompletedByValidate().contains("_")) {
                cr.add(Restrictions.like("completedByValidate", req.getCompletedByValidate()));
                
                
            } else {
                cr.add(Restrictions.eq("completedByValidate", req.getCompletedByValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getExcludeManufacturerSn())) {
            if (req.getExcludeManufacturerSn().contains("%") || req.getExcludeManufacturerSn().contains("_")) {
                cr.add(Restrictions.like("excludeManufacturerSn", req.getExcludeManufacturerSn()));
                
                
            } else {
                cr.add(Restrictions.eq("excludeManufacturerSn", req.getExcludeManufacturerSn()));
            }
        }
        
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.asc("gtype"));
        List<GtType> list=cr.list();
        
        return list;
        
    }
    
    public GtType getGtType(String gtype, String businessUnit, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getGtType(session, gtype, businessUnit, businessUnits);
    }
     
    public GtType getGtType(Session session, String gtype, String businessUnit, List<String> businessUnits) {
        GtType gtType = null;
        Criteria cr = session.createCriteria(GtType.class);
        cr.add(Restrictions.eq("gtype", gtype));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        List<GtType> response = cr.list();
         if (response != null && !response.isEmpty()) {
             gtType = response.get(0);
             if (response.size() > 1) {
                 for (GtType gtH : response) {
                     if (businessUnit.equals(gtH.getBusinessUnit())) {
                         gtType = gtH;
                         break;
                     }
                 }
             }
         }
         return gtType;
    }
    
    public List<GtTypeHist> getGtTypeHistList(String gtype, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        Criteria cr = session.createCriteria(GtTypeHist.class);
        cr.add(Restrictions.eq("gtype", gtype));
        cr.add(Restrictions.in("businessUnit", businessUnits));
        cr.addOrder(Order.desc("typeRev"));
        List<GtTypeHist> typehist = cr.list();
        return typehist;
    }
    
    public void saveOrUpdateGtType(GtType gtType, boolean isNewRecord) throws Exception {
        Session session = sessionFactory.getCurrentSession();
        saveOrUpdateGtType(session, gtType, isNewRecord);
    }
   
    public void saveOrUpdateGtType(Session session, GtType gtType, boolean isNewRecord) throws Exception {
        if(session == null) {
            session = sessionFactory.getCurrentSession();
        }
        if (isNewRecord) {
            session.save(gtType);
        } else {
            session.update(gtType);
        }
        GtTypeHist gtTypeHist = new GtTypeHist();
        GtTypeExtHist gtTypeExtHist = new GtTypeExtHist();
        copyProperties(gtType, gtTypeHist);
        if(gtType.getGtTypeExt() != null) {
            copyProperties(gtType.getGtTypeExt(), gtTypeExtHist);
        } else {
            gtTypeExtHist.setBusinessUnit(gtType.getBusinessUnit());
            gtTypeExtHist.setGtype(gtType.getGtype());
            gtTypeExtHist.setTypeRev(gtType.getTypeRev());
        }
        gtTypeHist.setGtTypeExt(gtTypeExtHist);
        gtTypeExtHist.setGtTypeHist(gtTypeHist);
        session.save(gtTypeHist);
    }

    public Boolean deleteGtTypeRecord(String gtype, String businessUnit) {
        StringBuilder sb = new StringBuilder(2048);
        sb.append("DELETE \n");
        sb.append("FROM GT_TYPE \n");
        sb.append("WHERE GTYPE = :gtype \n");
        sb.append("AND BUSINESS_UNIT = :businessUnit \n");

        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sb.toString());

        query.setParameter("gtype", gtype);
        query.setParameter("businessUnit", businessUnit);
        query.executeUpdate();
        return true;
    }

    public Boolean saveOrUpdateAcGtAccessOnly(Session session, AcGtAccess acGtAccess, String login) {
        ZNextId zNextId = null;
        if(acGtAccess.getAcGtsn() == null || acGtAccess.getAcGtsn() == 0) {
            zNextId = getNext("AC_GT_ACCESS", acGtAccess.getBusinessUnit(), "AC_GTSN");
            acGtAccess.setAcGtsn(zNextId.getNextId());
        }
        acGtAccess.setWhoModified(login);
        Date now = utilDAO.getCurrentUTCDate();
        acGtAccess.setDateModified(now);
        session.saveOrUpdate(acGtAccess);
        return true;
    }
    
    public Boolean saveOrUpdateAcGtAccess(AcGtAccess acGtAccess){  
        Session session = sessionFactory.getCurrentSession();
        return saveOrUpdateAcGtAccess(session, acGtAccess);
    }
    
    public Boolean saveOrUpdateAcGtAccess(Session session, AcGtAccess acGtAccess){    
        GtPwadmin gtPwadmin = null;
        boolean isNew = acGtAccess.getAcGtAccessPk() == 0;
        
        String who = acGtAccess.getWhoModified();
        if (who == null) {
            who = "system";
        }
        saveOrUpdateAcGtAccessOnly(session, acGtAccess, who);
        
        if (isNew) {
            gtPwadmin = new GtPwadmin(0, acGtAccess.getAcGtsn(), "F", "T", "F", "F", acGtAccess.getBusinessUnit(), "F", "F", "F", "F", "F", "F", "F", "F", "F", "F", "T", "T", "F", "F", "F", "F", "F", "F");
            session.save(gtPwadmin);
        }
        return true;
    }
    
    public GtType defaultGtType() {
        GtType gtType = new GtType();
        gtType.setGtype("DFLT");
        gtType.setGtypeDesc("DFLT");
        gtType.setUsingNcTrace("T");
        gtType.setCalDueOnCkIn("F");
        gtType.setCalDueBfCkOut("M");
        gtType.setEditCalEmployee("F");
        gtType.setTypeRev(1);
        gtType.setAllowModDtTaken("F");
        gtType.setLockCalStartdate("F");
        gtType.setLockCalDueMaint("F");
        gtType.setLockCalDueRslt("F");
        gtType.setLockNextCalDate("F");
        gtType.setCalStdValidate("O");
        gtType.setReqResultText("N");
        gtType.setStatusRequired("F");
        gtType.setPnValidate("O");
        gtType.setStatusValidate("O");
        gtType.setProcedureValidate("O");
        gtType.setReqPassFail("N");
        gtType.setEditCompleteDate("F");
        gtType.setTransOutCaldue("N");
        gtType.setChkOutVCaldue("N");
        gtType.setCalDueReq("N");
        gtType.setCertificateReq("N");
        gtType.setToolClassValidate("O");
        gtType.setFedSupplyCodeValidate("O");
        gtType.setFedSupplyClassValidate("O");
        gtType.setAllowNullDateOfReturn("T");
        gtType.setWarnIfToolKitEmployee("M");
        gtType.setWarnIfToolKitSupplier("M");
        gtType.setWarnIfToolKitTransfer("M");
        gtType.setWarnDeletingCheckedOut("M");
        gtType.setAttachmentGrp(0);
        gtType.setManufacturerValidate("O");
        gtType.setEmployeeValidateTrans("T");
        gtType.setPromptPasswd("F");
        gtType.setReqNcCalComplete("F");
        gtType.setReqNcClsCalComplete("F");
        gtType.setClearCalEscDue("F");
        gtType.setClearTransEscDue("F");
        gtType.setPmDueBfCkOut("N");
        gtType.setChkOutVPmdue("N");
        gtType.setTransOutPmdue("N");
        gtType.setPmDueOnCkIn("T");
        gtType.setToolMfgOnly("F");
        gtType.setToolFamilyValidate("O");
        gtType.setToolNumbersEntered("N");
        gtType.setAlwPartialTstStationTrans("P");
        gtType.setSendWarnDirectToEscid("F");
        gtType.setLockInDateCompleted("T");
        gtType.setLockCalDueInSup("F");
        gtType.setCalDueOnRecalcStatus("F");
        gtType.setGageValidate("O");
        gtType.setAlwRecToolIfCalFail("T");
        gtType.setChkOutIfCalFail("T");
        gtType.setChkOutVIfCalFail("T");
        gtType.setTransOutIfCalFail("T");
        gtType.setHidePropertyRecordTab("F");
        gtType.setAutoSequenceToolnumbers("F");
        gtType.setForceAutoSequenceUse("F");
        gtType.setSendProgramNotification("F");
        gtType.setToolNumIndex(0);
        gtType.setChkOutCustomerCalDue("N");
        gtType.setChkOutCustIfCalFail("F");
        gtType.setChkOutCustomerPmDue("N");
        gtType.setWarnIfToolKitCustomer("M");
        gtType.setCalcCalibFreqEndOfMonth("F");
        gtType.setContractValidate("O");
        gtType.setProjectValidate("O");
        gtType.setEditProject("F");
        gtType.setEditContract("F");
        gtType.setUseProjectToProgram("F");
        gtType.setCompletedByValidate("O");
        gtType.setExcludeManufacturerSn("F");
        gtType.setCcPrimaryLocationContact("F");
        gtType.setCcSecondaryLocationContact("F");
        gtType.setCcAlternateLocationContact("F");
        gtType.setMaintScreen(0L);
        
        return gtType;
    }

    public GtTypeHist getGtTypeHistByRevision(Session session, String gtype, long typeRev, String businessUnit) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.EQ, "typeRev", typeRev));
        conditions.add(new QueryCondition(ConditionType.EQ, "businessUnit", businessUnit));
        return querySingle(session, GtTypeHist.class, conditions);
    }

    public List<GtType> getGtTypeList(List<String> gtypeList, List<String> businessUnitList) {
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.IN, "gtype", gtypeList));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnitList));
        return queryList(GtType.class, conditions);
    }

    public Map<String, RecordIdentityInfo> getGtTypeHistIdentityInfo(List<String> businessUnitList, List<String> gtTypes) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT MAX(TYPE_REV) AS MAXREV, GTYPE, BUSINESS_UNIT FROM GT_TYPE_HIST WHERE GTYPE IN :gtTypes AND BUSINESS_UNIT IN :businessUnitList GROUP BY GTYPE, BUSINESS_UNIT");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.addScalar("MAXREV", StandardBasicTypes.LONG);
        query.addScalar("GTYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.setParameterList("gtTypes", gtTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for(Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }
    public Map<String, RecordIdentityInfo> getGtTypeIdentityInfo(List<String> businessUnitList, List<String> gtTypes) {
        StringBuilder sql = new StringBuilder();
        sql.append(" SELECT GT_TYPE.TYPE_REV, GT_TYPE.GTYPE, GT_TYPE.BUSINESS_UNIT, GT_TYPE.GT_TYPE_PK, GT_TYPE_EXT.GT_TYPE_PK EXT_PK FROM GT_TYPE ")
                .append(" LEFT JOIN GT_TYPE_EXT ON GT_TYPE_EXT.GT_TYPE_PK = GT_TYPE.GT_TYPE_PK")
                .append(" WHERE GT_TYPE.GTYPE IN :gtTypes AND GT_TYPE.BUSINESS_UNIT IN :businessUnitList");
        Session session = sessionFactory.getCurrentSession();
        NativeQuery query = session.createNativeQuery(sql.toString());
        query.setParameterList("gtTypes", gtTypes);
        query.setParameterList("businessUnitList", businessUnitList);
        query.addScalar("TYPE_REV", StandardBasicTypes.LONG);
        query.addScalar("GTYPE", StandardBasicTypes.STRING);
        query.addScalar("BUSINESS_UNIT", StandardBasicTypes.STRING);
        query.addScalar("GT_TYPE_PK", StandardBasicTypes.LONG);
        query.addScalar("EXT_PK", StandardBasicTypes.LONG);
        List<Object[]> list = query.list();
        Map<String, RecordIdentityInfo> recordMap = new HashMap<>();
        for(Object[] element: list) {
            RecordIdentityInfo identityInfo = new RecordIdentityInfo();
            identityInfo.setRevision(element[0] == null ? 0L: (Long)element[0]);
            identityInfo.setCode(StringHelper.getStringValueFromQueryResult(element[1]));
            identityInfo.setBusinessUnit(StringHelper.getStringValueFromQueryResult(element[2]));
            identityInfo.setPk(element[3] == null ? 0L: (Long)element[3]);
            identityInfo.setExtPk(element[4] == null ? 0L: (Long)element[4]);
            recordMap.put(identityInfo.getCode(), identityInfo);
        }
        return recordMap;
    }
}
