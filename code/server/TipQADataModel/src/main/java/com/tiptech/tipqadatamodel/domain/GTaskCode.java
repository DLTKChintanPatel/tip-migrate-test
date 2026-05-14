// LINT_TAG 7759C020D8241141C9B21816559EC06A235246EBA7006D276D929A16C2B4A28A
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.StringHelper;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author Ryali
 */
@Entity
@Table(name = "G_TASK_CODE")
public class GTaskCode extends DomainBase {

    @EmbeddedId
    private GTaskCodeId gTaskCodeId;
    @Transient
    private String taskCode;
    @Column(name = "TASK_DESC", length = 50)
    private String taskDesc;
    @Column(name = "TASK_PLAN_MTSN")
    private Long taskPlanMtsn;
    @Column(name = "ATTACH_GRP_TASK_PLAN", nullable = false)
    private long attachGrpTaskPlan;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Transient
    private String businessUnit;
    @Column(name = "APPLIES_TO_DM", nullable = false, length = 1)
    private String appliesToDM;
    @Column(name = "TASK_COMPLETION", nullable = false, length = 1)
    private String taskPlanCompletion;
    @Transient
    private String stringTaskPlanMtsn;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "APPLIES_TO_APQ", length = 1)
    private String appliesToAPQ;
    @Column(name = "HEADER", length = 1)
    private String header;
    @Column(name = "RISK_ASSESSMENT_REQ", length = 1)
    private String riskAssesmentRequired;
    @Column(name = "ALW_SCHEDULE_STAT_IMPACT_APQ", length = 1)
    private String alwScheduleStatImpactApq;
    @Column(name = "APPLIES_TO_CM", length = 1)
    private String appliesToCM;
    @Column(name = "TASK_APPROVAL_REQUIRED", nullable = false, length = 1)
    private String taskApprovalRequired;
    
    public GTaskCode() {
        this.gTaskCodeId = new GTaskCodeId();
    }
	
    public GTaskCode(String taskCode, long attachGrpTaskPlan, String RStatus, String businessUnit, String preventPriorTaskEditSeq, String appliesToDM, String taskPlanCompletion) {
        this.taskCode = taskCode;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
        this.appliesToDM = taskPlanCompletion;
        if(preventPriorTaskEditSeq == null) {}
        this.gTaskCodeId = new GTaskCodeId(taskCode, businessUnit);
    }
    public GTaskCode(String taskCode, String taskDesc, Long taskPlanMtsn, long attachGrpTaskPlan, String RStatus, String businessUnit, String appliesToDM, String taskPlanCompletion, String stringTaskPlanMtsn) {
       this.taskCode = taskCode;
       this.taskDesc = taskDesc;
       this.taskPlanMtsn = taskPlanMtsn;
       this.attachGrpTaskPlan = attachGrpTaskPlan;
       this.RStatus = RStatus;
       this.businessUnit = businessUnit;
       this.appliesToDM = appliesToDM;
       this.appliesToDM = taskPlanCompletion;
       this.stringTaskPlanMtsn = stringTaskPlanMtsn;
       this.gTaskCodeId = new GTaskCodeId(taskCode, businessUnit);
    }

    public GTaskCode(String taskCode, String taskDesc, Long taskPlanMtsn, long attachGrpTaskPlan, String RStatus, String businessUnit, String appliesToDM, String taskPlanCompletion, String stringTaskPlanMtsn, String appliesToAPQ, String header, String riskAssesmentRequired) {
        this.taskCode = taskCode;
        this.taskDesc = taskDesc;
        this.taskPlanMtsn = taskPlanMtsn;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
        this.appliesToDM = taskPlanCompletion;
        this.stringTaskPlanMtsn = stringTaskPlanMtsn;
        this.appliesToAPQ = appliesToAPQ;
        this.header = header;
        this.riskAssesmentRequired = riskAssesmentRequired;
        this.gTaskCodeId = new GTaskCodeId(taskCode, businessUnit);
    }

    public GTaskCodeId getgTaskCodeId() {
        return gTaskCodeId;
    }

    public void setgTaskCodeId(GTaskCodeId gTaskCodeId) {
        this.gTaskCodeId = gTaskCodeId;
        this.taskCode = this.gTaskCodeId.getTaskCode();
        this.businessUnit = this.gTaskCodeId.getBusinessUnit();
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

    public String getTaskCode() {
        return taskCode;
    }

    public void setTaskCode(String taskCode) {
        this.taskCode = taskCode;
        this.gTaskCodeId.setTaskCode(taskCode);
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
        this.gTaskCodeId.setBusinessUnit(businessUnit);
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

    public String getStringTaskPlanMtsn() {
        return stringTaskPlanMtsn;
    }

    public void setStringTaskPlanMtsn(String stringTaskPlanMtsn) {
        this.stringTaskPlanMtsn = stringTaskPlanMtsn;
    }

    public String getAppliesToAPQ() {
        return appliesToAPQ;
    }

    public void setAppliesToAPQ(String appliesToAPQ) {
        this.appliesToAPQ = StringHelper.isNullorEmpty(appliesToAPQ) ? "F" : appliesToAPQ;
    }

    public String getHeader() {
        return header;
    }

    public void setHeader(String header) {
        this.header = StringHelper.isNullorEmpty(header) ? "F" : header;
    }

    public String getRiskAssesmentRequired() {
        return riskAssesmentRequired;
    }

    public void setRiskAssesmentRequired(String riskAssesmentRequired) {
        this.riskAssesmentRequired = StringHelper.isNullorEmpty(riskAssesmentRequired) ? "F" : riskAssesmentRequired;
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
}