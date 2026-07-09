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

import org.hibernate.Session;
import org.hibernate.SessionFactory;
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
       List<QueryCondition> conditions = new ArrayList<>();
       List<OrderCondition> orderConditions = new ArrayList<>();
       if (!StringHelper.isNullorEmpty(req.getGtype())) {
            if (req.getGtype().contains("%") || req.getGtype().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtype", req.getGtype()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtype", req.getGtype()));
            }
        }
       if (!StringHelper.isNullorEmpty(req.getGtypeDesc())) {
            if (req.getGtypeDesc().contains("%") || req.getGtypeDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gtypeDesc", req.getGtypeDesc()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gtypeDesc", req.getGtypeDesc()));
            }
        }

        if (req.getMaintScreen()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "maintScreen", req.getMaintScreen()));
            }

        if (req.getTypeOrder()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "typeOrder", req.getTypeOrder()));
            }

        if (!StringHelper.isNullorEmpty(req.getLocValidate())) {
            if (req.getLocValidate().contains("%") || req.getLocValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "locValidate", req.getLocValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "locValidate", req.getLocValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCategoryValidate())) {
            if (req.getCategoryValidate().contains("%") || req.getCategoryValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "categoryValidate", req.getCategoryValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "categoryValidate", req.getCategoryValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getRepairValidate())) {
            if (req.getRepairValidate().contains("%") || req.getRepairValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "repairValidate", req.getRepairValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "repairValidate", req.getRepairValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEmployeeValidate())) {
            if (req.getEmployeeValidate().contains("%") || req.getEmployeeValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "employeeValidate", req.getEmployeeValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "employeeValidate", req.getEmployeeValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalDueConfig())) {
            if (req.getCalDueConfig().contains("%") || req.getCalDueConfig().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calDueConfig", req.getCalDueConfig()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calDueConfig", req.getCalDueConfig()));
            }
        }
        if (req.getDfltNumInvTrans()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "dfltNumInvTrans", req.getDfltNumInvTrans()));
            }
         if (!StringHelper.isNullorEmpty(req.getCalLabelPrint())) {
            if (req.getCalLabelPrint().contains("%") || req.getCalLabelPrint().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calLabelPrint", req.getCalLabelPrint()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calLabelPrint", req.getCalLabelPrint()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getUsingNcTrace())) {
            if (req.getUsingNcTrace().contains("%") || req.getUsingNcTrace().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "usingNcTrace", req.getUsingNcTrace()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "usingNcTrace", req.getUsingNcTrace()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalDueOnCkIn())) {
            if (req.getCalDueOnCkIn().contains("%") || req.getCalDueOnCkIn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calDueOnCkIn", req.getCalDueOnCkIn()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calDueOnCkIn", req.getCalDueOnCkIn()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalDueBfCkOut())) {
            if (req.getCalDueBfCkOut().contains("%") || req.getCalDueBfCkOut().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calDueBfCkOut", req.getCalDueBfCkOut()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calDueBfCkOut", req.getCalDueBfCkOut()));
            }
        }
         if (req.getDfltNumDysCkO()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "dfltNumDysCkO", req.getDfltNumDysCkO()));
            }

        if (!StringHelper.isNullorEmpty(req.getWoValidate())) {
            if (req.getWoValidate().contains("%") || req.getWoValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "woValidate", req.getWoValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "woValidate", req.getWoValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEditCalEmployee())) {
            if (req.getEditCalEmployee().contains("%") || req.getEditCalEmployee().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "editCalEmployee", req.getEditCalEmployee()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "editCalEmployee", req.getEditCalEmployee()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getSupValidate())) {
            if (req.getSupValidate().contains("%") || req.getSupValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "supValidate", req.getSupValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "supValidate", req.getSupValidate()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getPoValidate())) {
            if (req.getPoValidate().contains("%") || req.getPoValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "poValidate", req.getPoValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "poValidate", req.getPoValidate()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getAlwChkoutLtZero())) {
            if (req.getAlwChkoutLtZero().contains("%") || req.getAlwChkoutLtZero().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "alwChkoutLtZero", req.getAlwChkoutLtZero()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "alwChkoutLtZero", req.getAlwChkoutLtZero()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getDefaultStockRoom())) {
            if (req.getDefaultStockRoom().contains("%") || req.getDefaultStockRoom().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "defaultStockRoom", req.getDefaultStockRoom()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "defaultStockRoom", req.getDefaultStockRoom()));
            }
        }
         if (req.getTypeRev()!=0) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "typeRev", req.getTypeRev()));
            }

         if (req.getRevDate()!=null) {
             conditions.add(new QueryCondition(ConditionType.LIKE, "typeRev", req.getTypeRev()));
            }
         if (!StringHelper.isNullorEmpty(req.getWhoModified())) {
            if (req.getWhoModified().contains("%") || req.getWhoModified().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "whoModified", req.getWhoModified()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "whoModified", req.getWhoModified()));
            }
        }
         if (!StringHelper.isNullorEmpty(req.getAllowModDtTaken())) {
            if (req.getAllowModDtTaken().contains("%") || req.getAllowModDtTaken().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "allowModDtTaken", req.getAllowModDtTaken()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "allowModDtTaken", req.getAllowModDtTaken()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalScreenDesc())) {
            if (req.getCalScreenDesc().contains("%") || req.getCalScreenDesc().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calScreenDesc", req.getCalScreenDesc()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calScreenDesc", req.getCalScreenDesc()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockCalStartdate())) {
            if (req.getLockCalStartdate().contains("%") || req.getLockCalStartdate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockCalStartdate", req.getLockCalStartdate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockCalStartdate", req.getLockCalStartdate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockCalDueMaint())) {
            if (req.getLockCalDueMaint().contains("%") || req.getLockCalDueMaint().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockCalDueMaint", req.getLockCalDueMaint()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockCalDueMaint", req.getLockCalDueMaint()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockCalDueRslt())) {
            if (req.getLockCalDueRslt().contains("%") || req.getLockCalDueRslt().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockCalDueRslt", req.getLockCalDueRslt()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockCalDueRslt", req.getLockCalDueRslt()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockNextCalDate())) {
            if (req.getLockNextCalDate().contains("%") || req.getLockNextCalDate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockNextCalDate", req.getLockNextCalDate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockNextCalDate", req.getLockNextCalDate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalStdValidate())) {
            if (req.getCalStdValidate().contains("%") || req.getCalStdValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calStdValidate", req.getCalStdValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calStdValidate", req.getCalStdValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getIssuedToValidate())) {
            if (req.getIssuedToValidate().contains("%") || req.getIssuedToValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "issuedToValidate", req.getIssuedToValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "issuedToValidate", req.getIssuedToValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReqResultText())) {
            if (req.getReqResultText().contains("%") || req.getReqResultText().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "reqResultText", req.getReqResultText()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "reqResultText", req.getReqResultText()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getStatusRequired())) {
            if (req.getStatusRequired().contains("%") || req.getStatusRequired().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "statusRequired", req.getStatusRequired()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "statusRequired", req.getStatusRequired()));
            }
        }

        if (req.getGtGoodDays()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "gtGoodDays", req.getGtGoodDays()));
            }
        if (req.getGtBadDays()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "gtBadDays", req.getGtBadDays()));
            }

        if (req.getEscNotifyCalib()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "escNotifyCalib", req.getEscNotifyCalib()));
            }
        if (req.getEscOverdueCalib()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "escOverdueCalib", req.getEscOverdueCalib()));
            }
        if (req.getEscNotifyCalib()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "escNotifyTran", req.getEscNotifyCalib()));
            }
        if (req.getEscOverdueTran()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "escOverdueTran", req.getEscOverdueTran()));
            }
        if (!StringHelper.isNullorEmpty(req.getPnValidate())) {
            if (req.getPnValidate().contains("%") || req.getPnValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "pnValidate", req.getPnValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "pnValidate", req.getPnValidate()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getStatusValidate())) {
            if (req.getStatusValidate().contains("%") || req.getStatusValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "statusValidate", req.getStatusValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "statusValidate", req.getStatusValidate()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getProcedureValidate())) {
            if (req.getProcedureValidate().contains("%") || req.getProcedureValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "procedureValidate", req.getProcedureValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "procedureValidate", req.getProcedureValidate()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getReqPassFail())) {
            if (req.getReqPassFail().contains("%") || req.getReqPassFail().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "reqPassFail", req.getReqPassFail()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "statusValidate", req.getReqPassFail()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getEditCompleteDate())) {
            if (req.getEditCompleteDate().contains("%") || req.getEditCompleteDate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "editCompleteDate", req.getEditCompleteDate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "editCompleteDate", req.getEditCompleteDate()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getTransOutCaldue())) {
            if (req.getTransOutCaldue().contains("%") || req.getTransOutCaldue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "transOutCaldue", req.getTransOutCaldue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "transOutCaldue", req.getTransOutCaldue()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getChkOutVCaldue())) {
            if (req.getChkOutVCaldue().contains("%") || req.getChkOutVCaldue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutVCaldue", req.getChkOutVCaldue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutVCaldue", req.getChkOutVCaldue()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCalDueReq())) {
            if (req.getCalDueReq().contains("%") || req.getCalDueReq().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calDueReq", req.getCalDueReq()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calDueReq", req.getCalDueReq()));
            }
        }

        if (!StringHelper.isNullorEmpty(req.getCertificateReq())) {
            if (req.getCertificateReq().contains("%") || req.getCertificateReq().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "certificateReq", req.getCertificateReq()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "certificateReq", req.getCertificateReq()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolClassValidate())) {
            if (req.getToolClassValidate().contains("%") || req.getToolClassValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolClassValidate", req.getToolClassValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolClassValidate", req.getToolClassValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyCodeValidate())) {
            if (req.getFedSupplyCodeValidate().contains("%") || req.getFedSupplyCodeValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "fedSupplyCodeValidate", req.getFedSupplyCodeValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyCodeValidate", req.getFedSupplyCodeValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getFedSupplyClassValidate())) {
            if (req.getFedSupplyClassValidate().contains("%") || req.getFedSupplyClassValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "fedSupplyClassValidate", req.getFedSupplyClassValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "fedSupplyClassValidate", req.getFedSupplyClassValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAllowNullDateOfReturn())) {
            if (req.getAllowNullDateOfReturn().contains("%") || req.getAllowNullDateOfReturn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "allowNullDateOfReturn", req.getAllowNullDateOfReturn()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "allowNullDateOfReturn", req.getAllowNullDateOfReturn()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitEmployee())) {
            if (req.getWarnIfToolKitEmployee().contains("%") || req.getWarnIfToolKitEmployee().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "warnIfToolKitEmployee", req.getWarnIfToolKitEmployee()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "warnIfToolKitEmployee", req.getWarnIfToolKitEmployee()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitSupplier())) {
            if (req.getWarnIfToolKitSupplier().contains("%") || req.getWarnIfToolKitSupplier().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "warnIfToolKitSupplier", req.getWarnIfToolKitSupplier()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "warnIfToolKitSupplier", req.getWarnIfToolKitSupplier()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitTransfer())) {
            if (req.getWarnIfToolKitTransfer().contains("%") || req.getWarnIfToolKitTransfer().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "warnIfToolKitTransfer", req.getWarnIfToolKitTransfer()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "warnIfToolKitTransfer", req.getWarnIfToolKitTransfer()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnDeletingCheckedOut())) {
            if (req.getWarnDeletingCheckedOut().contains("%") || req.getWarnDeletingCheckedOut().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "warnDeletingCheckedOut", req.getWarnDeletingCheckedOut()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "warnDeletingCheckedOut", req.getWarnDeletingCheckedOut()));
            }
        }
        if (req.getCommentsMtsn()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "commentsMtsn", req.getCommentsMtsn()));
            }
        if (req.getAttachmentGrp()!=0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "attachmentGrp", req.getAttachmentGrp()));
            }

        if (!StringHelper.isNullorEmpty(req.getManufacturerValidate())) {
            if (req.getManufacturerValidate().contains("%") || req.getManufacturerValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "manufacturerValidate", req.getManufacturerValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "manufacturerValidate", req.getManufacturerValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEmployeeValidateTrans())) {
            if (req.getEmployeeValidateTrans().contains("%") || req.getEmployeeValidateTrans().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "employeeValidateTrans", req.getEmployeeValidateTrans()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "employeeValidateTrans", req.getEmployeeValidateTrans()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPromptPasswd())) {
            if (req.getPromptPasswd().contains("%") || req.getPromptPasswd().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "promptPasswd", req.getPromptPasswd()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "promptPasswd", req.getPromptPasswd()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReqNcCalComplete())) {
            if (req.getReqNcCalComplete().contains("%") || req.getReqNcCalComplete().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "reqNcCalComplete", req.getReqNcCalComplete()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "reqNcCalComplete", req.getReqNcCalComplete()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getReqNcClsCalComplete())) {
            if (req.getReqNcClsCalComplete().contains("%") || req.getReqNcClsCalComplete().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "reqNcClsCalComplete", req.getReqNcClsCalComplete()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "reqNcClsCalComplete", req.getReqNcClsCalComplete()));
            }
        }
        if (req.getEscNotifyPm()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "escNotifyPm", req.getEscNotifyPm()));
            }
        if (req.getEscOverduePm()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "escOverduePm", req.getEscOverduePm()));
            }
        if (!StringHelper.isNullorEmpty(req.getClearCalEscDue())) {
            if (req.getClearCalEscDue().contains("%") || req.getClearCalEscDue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "clearCalEscDue", req.getClearCalEscDue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "clearCalEscDue", req.getClearCalEscDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getClearTransEscDue())) {
            if (req.getClearTransEscDue().contains("%") || req.getClearTransEscDue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "clearTransEscDue", req.getClearTransEscDue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "clearTransEscDue", req.getClearTransEscDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPmDueBfCkOut())) {
            if (req.getPmDueBfCkOut().contains("%") || req.getPmDueBfCkOut().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "pmDueBfCkOut", req.getPmDueBfCkOut()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "pmDueBfCkOut", req.getPmDueBfCkOut()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutVPmdue())) {
            if (req.getChkOutVPmdue().contains("%") || req.getChkOutVPmdue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutVPmdue", req.getChkOutVPmdue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutVPmdue", req.getChkOutVPmdue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getTransOutPmdue())) {
            if (req.getTransOutPmdue().contains("%") || req.getTransOutPmdue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "transOutPmdue", req.getTransOutPmdue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "transOutPmdue", req.getTransOutPmdue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getPmDueOnCkIn())) {
            if (req.getPmDueOnCkIn().contains("%") || req.getPmDueOnCkIn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "pmDueOnCkIn", req.getPmDueOnCkIn()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "pmDueOnCkIn", req.getPmDueOnCkIn()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolMfgOnly())) {
            if (req.getToolMfgOnly().contains("%") || req.getToolMfgOnly().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolMfgOnly", req.getToolMfgOnly()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolMfgOnly", req.getToolMfgOnly()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolFamily())) {
            if (req.getToolFamily().contains("%") || req.getToolFamily().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolFamily", req.getToolFamily()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolFamily", req.getToolFamily()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolFamilyValidate())) {
            if (req.getToolFamilyValidate().contains("%") || req.getToolFamilyValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolFamilyValidate", req.getToolFamilyValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolFamilyValidate", req.getToolFamilyValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolNumbersEntered())) {
            if (req.getToolNumbersEntered().contains("%") || req.getToolNumbersEntered().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumbersEntered", req.getToolNumbersEntered()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumbersEntered", req.getToolNumbersEntered()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAlwPartialTstStationTrans())) {
            if (req.getAlwPartialTstStationTrans().contains("%") || req.getAlwPartialTstStationTrans().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "alwPartialTstStationTrans", req.getAlwPartialTstStationTrans()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "alwPartialTstStationTrans", req.getAlwPartialTstStationTrans()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getSendWarnDirectToEscid())) {
            if (req.getSendWarnDirectToEscid().contains("%") || req.getSendWarnDirectToEscid().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "sendWarnDirectToEscid", req.getSendWarnDirectToEscid()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "sendWarnDirectToEscid", req.getSendWarnDirectToEscid()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalculateToolUsage())) {
            if (req.getCalculateToolUsage().contains("%") || req.getCalculateToolUsage().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calculateToolUsage", req.getCalculateToolUsage()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calculateToolUsage", req.getCalculateToolUsage()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockInDateCompleted())) {
            if (req.getLockInDateCompleted().contains("%") || req.getLockInDateCompleted().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockInDateCompleted", req.getLockInDateCompleted()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockInDateCompleted", req.getLockInDateCompleted()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getLockCalDueInSup())) {
            if (req.getLockCalDueInSup().contains("%") || req.getLockCalDueInSup().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "lockCalDueInSup", req.getLockCalDueInSup()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "lockCalDueInSup", req.getLockCalDueInSup()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalDueOnRecalcStatus())) {
            if (req.getCalDueOnRecalcStatus().contains("%") || req.getCalDueOnRecalcStatus().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calDueOnRecalcStatus", req.getCalDueOnRecalcStatus()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calDueOnRecalcStatus", req.getCalDueOnRecalcStatus()));
            }
        }
        if (req.getCertReportMtsn()!=null) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "certReportMtsn", req.getCertReportMtsn()));
            }
        if (!StringHelper.isNullorEmpty(req.getGageValidate())) {
            if (req.getGageValidate().contains("%") || req.getGageValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "gageValidate", req.getGageValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "gageValidate", req.getGageValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAlwRecToolIfCalFail())) {
            if (req.getAlwRecToolIfCalFail().contains("%") || req.getAlwRecToolIfCalFail().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "alwRecToolIfCalFail", req.getAlwRecToolIfCalFail()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "alwRecToolIfCalFail", req.getAlwRecToolIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutIfCalFail())) {
            if (req.getChkOutIfCalFail().contains("%") || req.getChkOutIfCalFail().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutIfCalFail", req.getChkOutIfCalFail()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutIfCalFail", req.getChkOutIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutVIfCalFail())) {
            if (req.getChkOutVIfCalFail().contains("%") || req.getChkOutVIfCalFail().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutVIfCalFail", req.getChkOutVIfCalFail()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutVIfCalFail", req.getChkOutVIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getTransOutIfCalFail())) {
            if (req.getTransOutIfCalFail().contains("%") || req.getTransOutIfCalFail().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "transOutIfCalFail", req.getTransOutIfCalFail()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "transOutIfCalFail", req.getTransOutIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getHidePropertyRecordTab())) {
            if (req.getHidePropertyRecordTab().contains("%") || req.getHidePropertyRecordTab().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "hidePropertyRecordTab", req.getHidePropertyRecordTab()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "hidePropertyRecordTab", req.getHidePropertyRecordTab()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getAutoSequenceToolnumbers())) {
            if (req.getAutoSequenceToolnumbers().contains("%") || req.getAutoSequenceToolnumbers().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "autoSequenceToolnumbers", req.getAutoSequenceToolnumbers()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "autoSequenceToolnumbers", req.getAutoSequenceToolnumbers()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getForceAutoSequenceUse())) {
            if (req.getForceAutoSequenceUse().contains("%") || req.getForceAutoSequenceUse().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "forceAutoSequenceUse", req.getForceAutoSequenceUse()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "forceAutoSequenceUse", req.getForceAutoSequenceUse()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getSendProgramNotification())) {
            if (req.getSendProgramNotification().contains("%") || req.getSendProgramNotification().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "sendProgramNotification", req.getSendProgramNotification()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "sendProgramNotification", req.getSendProgramNotification()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getToolNumPrefix())) {
            if (req.getToolNumPrefix().contains("%") || req.getToolNumPrefix().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumPrefix", req.getToolNumPrefix()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "toolNumPrefix", req.getToolNumPrefix()));
            }
        }
        if (req.getToolNumIndex()!=0) {
            conditions.add(new QueryCondition(ConditionType.LIKE, "toolNumIndex", req.getToolNumIndex()));
            }
        if (!StringHelper.isNullorEmpty(req.getChkOutCustomerCalDue())) {
            if (req.getChkOutCustomerCalDue().contains("%") || req.getChkOutCustomerCalDue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutCustomerCalDue", req.getChkOutCustomerCalDue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutCustomerCalDue", req.getChkOutCustomerCalDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutCustIfCalFail())) {
            if (req.getChkOutCustIfCalFail().contains("%") || req.getChkOutCustIfCalFail().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutCustIfCalFail", req.getChkOutCustIfCalFail()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutCustIfCalFail", req.getChkOutCustIfCalFail()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getChkOutCustomerPmDue())) {
            if (req.getChkOutCustomerPmDue().contains("%") || req.getChkOutCustomerPmDue().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "chkOutCustomerPmDue", req.getChkOutCustomerPmDue()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "chkOutCustomerPmDue", req.getChkOutCustomerPmDue()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getWarnIfToolKitCustomer())) {
            if (req.getWarnIfToolKitCustomer().contains("%") || req.getWarnIfToolKitCustomer().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "warnIfToolKitCustomer", req.getWarnIfToolKitCustomer()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "warnIfToolKitCustomer", req.getWarnIfToolKitCustomer()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCalcCalibFreqEndOfMonth())) {
            if (req.getCalcCalibFreqEndOfMonth().contains("%") || req.getCalcCalibFreqEndOfMonth().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "calcCalibFreqEndOfMonth", req.getCalcCalibFreqEndOfMonth()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "calcCalibFreqEndOfMonth", req.getCalcCalibFreqEndOfMonth()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getContractValidate())) {
            if (req.getContractValidate().contains("%") || req.getContractValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "contractValidate", req.getContractValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "contractValidate", req.getContractValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getProjectValidate())) {
            if (req.getProjectValidate().contains("%") || req.getProjectValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "projectValidate", req.getProjectValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "projectValidate", req.getProjectValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEditProject())) {
            if (req.getEditProject().contains("%") || req.getEditProject().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "editProject", req.getEditProject()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "editProject", req.getEditProject()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getEditContract())) {
            if (req.getEditContract().contains("%") || req.getEditContract().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "editContract", req.getEditContract()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "editContract", req.getEditContract()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getUseProjectToProgram())) {
            if (req.getUseProjectToProgram().contains("%") || req.getUseProjectToProgram().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "useProjectToProgram", req.getUseProjectToProgram()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "useProjectToProgram", req.getUseProjectToProgram()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getCompletedByValidate())) {
            if (req.getCompletedByValidate().contains("%") || req.getCompletedByValidate().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "completedByValidate", req.getCompletedByValidate()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "completedByValidate", req.getCompletedByValidate()));
            }
        }
        if (!StringHelper.isNullorEmpty(req.getExcludeManufacturerSn())) {
            if (req.getExcludeManufacturerSn().contains("%") || req.getExcludeManufacturerSn().contains("_")) {
                conditions.add(new QueryCondition(ConditionType.LIKE, "excludeManufacturerSn", req.getExcludeManufacturerSn()));


            } else {
                conditions.add(new QueryCondition(ConditionType.EQ, "excludeManufacturerSn", req.getExcludeManufacturerSn()));
            }
        }

        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_ASC, "gtype"));
        List<GtType> list= queryList(GtType.class, conditions, orderConditions, session);

        return list;

    }

    public GtType getGtType(String gtype, String businessUnit, List<String> businessUnits) {
        Session session = sessionFactory.getCurrentSession();
        return getGtType(session, gtype, businessUnit, businessUnits);
    }

    public GtType getGtType(Session session, String gtype, String businessUnit, List<String> businessUnits) {
        GtType gtType = null;
        List<QueryCondition> conditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        //cr.add(Restrictions.eq("RStatus", "A"));
        List<GtType> response = queryList(GtType.class, conditions, session);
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
        List<QueryCondition> conditions = new ArrayList<>();
        List<OrderCondition> orderConditions = new ArrayList<>();
        conditions.add(new QueryCondition(ConditionType.EQ, "gtype", gtype));
        conditions.add(new QueryCondition(ConditionType.IN, "businessUnit", businessUnits));
        orderConditions.add(new OrderCondition(OrderType.ORDER_BY_DESC, "typeRev"));
        List<GtTypeHist> typehist = queryList(GtTypeHist.class, conditions, orderConditions, session);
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
        gtType.setLockWarehouse("F");
        gtType.setWarehouseValidate("O");
        gtType.setRequireToolClass("F");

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
