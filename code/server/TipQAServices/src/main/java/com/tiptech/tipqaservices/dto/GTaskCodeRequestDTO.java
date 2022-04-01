// LINT_TAG 81CEB515BF61FE2AC40B647CC9D0A6604CF3B954B12CBA128C907757EBCB1D63
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;
import org.apache.commons.lang3.StringUtils;

/**
 *
 * @author Ryali
 */
public class GTaskCodeRequestDTO extends RequestDTO {
    
     private String taskCode;
     private String taskDesc;
     private String taskPlanMtsn;
     private long attachGrpTaskPlan;
     private String RStatus;
     private String businessUnit;
     private String appliesToDM;
     private String taskPlanCompletion;
     private boolean newRecord;
     private boolean isDeleted;
     private boolean isUpdate;
     private String appliesToAPQ;
     private String header;
     private String riskAssesmentRequired;
     private String alwScheduleStatImpactApq;
     private String appliesToCM;
     private String taskApprovalRequired;
    private Boolean queryLbu = false;

    public Boolean getQueryLbu() {
        return queryLbu;
    }

    public void setQueryLbu(Boolean queryLbu) {
        this.queryLbu = queryLbu;
    }

    public String getAppliesToAPQ() {
        return appliesToAPQ;
    }

    public void setAppliesToAPQ(String appliesToAPQ) {
        this.appliesToAPQ = appliesToAPQ;
    }

    public String getHeader() {
        return header;
    }

    public void setHeader(String header) {
        this.header = header;
    }

    public String getRiskAssesmentRequired() {
        return riskAssesmentRequired;
    }

    public void setRiskAssesmentRequired(String riskAssesmentRequired) {
        this.riskAssesmentRequired = riskAssesmentRequired;
    }

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
    }

    public String getTaskDesc() {
        return taskDesc;
    }

    public void setTaskDesc(String taskDesc) {
        this.taskDesc = taskDesc;
    }

    public String getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(String taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public long getAttachGrpTaskPlan() {
        return attachGrpTaskPlan;
    }

    public void setAttachGrpTaskPlan(long attachGrpTaskPlan) {
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToDM() {
        return appliesToDM;
    }

    public void setAppliesToDM(String appliesToDM) {
        this.appliesToDM = appliesToDM;
    }

    public String getTaskPlanCompletion() {
        return taskPlanCompletion;
    }

    public void setTaskPlanCompletion(String taskPlanCompletion) {
        this.taskPlanCompletion = taskPlanCompletion;
    }

    public boolean isNewRecord() {
        return newRecord;
    }

    public void setNewRecord(boolean newRecord) {
        this.newRecord = newRecord;
    }

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean isDeleted) {
        this.isDeleted = isDeleted;
    }

    public boolean isIsUpdate() {
        return isUpdate;
    }

    public void setIsUpdate(boolean isUpdate) {
        this.isUpdate = isUpdate;
    }

    public String getAlwScheduleStatImpactApq() {
        return alwScheduleStatImpactApq;
    }

    public void setAlwScheduleStatImpactApq(String alwScheduleStatImpactApq) {
        this.alwScheduleStatImpactApq = alwScheduleStatImpactApq;
    }

    public String getAppliesToCM() {
        return appliesToCM;
    }

    public void setAppliesToCM(String appliesToCM) {
        this.appliesToCM = appliesToCM;
    }

    public String getTaskApprovalRequired() {
        return taskApprovalRequired;
    }

    public void setTaskApprovalRequired(String taskApprovalRequired) {
        this.taskApprovalRequired = taskApprovalRequired;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }
    
}
