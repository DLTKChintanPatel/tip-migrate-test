// LINT_TAG 9705965158E52B2581A58ED07278967601CE84FA8DBCE8DA71389C649EF9B448
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GTaskCode;
import com.tiptech.tipqadatamodel.domain.GTaskPlanTemplateLower;
import org.springframework.beans.BeanUtils;

import java.util.Date;

public class GTaskPlanTemplateLowerDetailsDTO {
     private long templateLLSN;
     private String businessUnit;
     private long templateULSN;
     private String taskCode;
     private String taskDesc;
     private Long taskPlanMtsn;
     private long attachGrpTaskPlan;
     private String whoModified;
     private Date dateModified;
     private Long taskSequence;
     private String assignTo;
     private String taskCompletion;
     private String header;
     private String riskAssessmentReq;
     private String isUpdating;
     private String taskApprovalRequired;
     private String origBusinessUnit;

    public GTaskPlanTemplateLowerDetailsDTO() {
    }

    public GTaskPlanTemplateLowerDetailsDTO(Object[] element) {
        this.templateLLSN = element[0] == null ? null : ((Number) element[0]).longValue();
        this.businessUnit = (String) element[1];
        this.templateULSN = element[2] == null ? null : ((Number) element[2]).longValue();
        this.taskCode = (String) element[3];
        this.taskDesc = (String) element[4];
        this.taskPlanMtsn = element[5] == null ? null : ((Number) element[5]).longValue();
        this.attachGrpTaskPlan = element[6] == null ? null : ((Number) element[6]).longValue();
        this.whoModified = (String) element[7];
        this.dateModified = (Date) element[8];
        this.taskSequence = element[9] == null ? null : ((Number) element[9]).longValue();
        this.assignTo = (String) element[10];
        this.taskCompletion = (String) element[11];
        this.header = (element[12] == null) ? "F" : (String) element[12];
        this.riskAssessmentReq = (element[13] == null) ? "F" : (String) element[13];
        this.taskApprovalRequired = ( element[14] == null) ? "F" : (String) element[14];
        this.origBusinessUnit = (String) element[15];
    }
    
    public GTaskPlanTemplateLowerDetailsDTO(GTaskPlanTemplateLower gTaskPlanTemplateLower, GTaskCode gTaskCode) {
        BeanUtils.copyProperties(gTaskPlanTemplateLower, this);
        this.taskCompletion = gTaskCode.getTaskPlanCompletion();
        this.header = gTaskCode.getHeader();
        this.riskAssessmentReq = gTaskCode.getRiskAssesmentRequired();
        this.taskApprovalRequired = gTaskCode.getTaskApprovalRequired();
    }

    public String getRiskAssessmentReq() {
        return riskAssessmentReq;
    }

    public void setRiskAssessmentReq(String riskAssessmentReq) {
        this.riskAssessmentReq = riskAssessmentReq;
    }

    public long getTemplateLLSN() {
        return templateLLSN;
    }

    public void setTemplateLLSN(long templateLLSN) {
        this.templateLLSN = templateLLSN;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getTemplateULSN() {
        return templateULSN;
    }

    public void setTemplateULSN(long templateULSN) {
        this.templateULSN = templateULSN;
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

    public Long getTaskPlanMtsn() {
        return taskPlanMtsn;
    }

    public void setTaskPlanMtsn(Long taskPlanMtsn) {
        this.taskPlanMtsn = taskPlanMtsn;
    }

    public long getAttachGrpTaskPlan() {
        return attachGrpTaskPlan;
    }

    public void setAttachGrpTaskPlan(long attachGrpTaskPlan) {
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public Long getTaskSequence() {
        return taskSequence;
    }

    public void setTaskSequence(Long taskSequence) {
        this.taskSequence = taskSequence;
    }

    public String getAssignTo() {
        return assignTo;
    }

    public void setAssignTo(String assignTo) {
        this.assignTo = assignTo;
    }

    public String getTaskCompletion() {
        return taskCompletion;
    }

    public void setTaskCompletion(String taskCompletion) {
        this.taskCompletion = taskCompletion;
    }

    public String getHeader() {
        return header;
    }

    public void setHeader(String header) {
        this.header = header;
    }

    public String getIsUpdating() {
        return isUpdating;
    }

    public void setIsUpdating(String isUpdating) {
        this.isUpdating = isUpdating;
    }

    public String getTaskApprovalRequired() {
        return taskApprovalRequired;
    }

    public void setTaskApprovalRequired(String taskApprovalRequired) {
        this.taskApprovalRequired = taskApprovalRequired;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}
