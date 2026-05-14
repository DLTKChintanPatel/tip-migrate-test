// LINT_TAG EE91E9CA0D324E7880FFE329D06430772B60F309C389211BBE3C36EAB959B169
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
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
@Table(name = "G_TASK_PLAN_TEMPLATE_LOWER")
public class GTaskPlanTemplateLower extends DomainBase {
    @EmbeddedId
    private GTaskPlanTemplateLowerId gTaskPlanTemplateLowerId;
     @Transient
     private long templateLLSN;
     @Transient
     private String businessUnit;
     @Column(name = "TEMPLATE_ULSN", nullable = false)
     private long templateULSN;
     @Column(name = "TASK_CODE", length = 10)
     private String taskCode;
     @Column(name = "TASK_DESC", length = 50)
     private String taskDesc;
     @Column(name = "TASK_PLAN_MTSN")
     private Long taskPlanMtsn;
     @Column(name = "ATTACH_GRP_TASK_PLAN", nullable = false)
     private long attachGrpTaskPlan;
     @Column(name = "WHO_MODIFIED", length = 8)
     private String whoModified;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     @Column(name = "DATE_MODIFIED", length = 7)
     private Date dateModified;
     @Column(name = "TASK_SEQUENCE")
     private Long taskSequence;
     @Column(name = "ASSIGN_TO", length = 8)
     private String assignTo;
     @Transient
     private String stringTaskPlanMtsn;
     @Column(name = "ORIG_BUSINESS_UNIT", length = 3)
     private String origBusinessUnit;

    public GTaskPlanTemplateLower() {
        this.gTaskPlanTemplateLowerId = new GTaskPlanTemplateLowerId();
    }
    
    public GTaskPlanTemplateLower(long templateLLSN, long templateULSN, String businessUnit, long attachGrpTaskPlan) {
        this.templateLLSN = templateLLSN;
        this.templateULSN = templateULSN;
        this.businessUnit = businessUnit;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
        this.gTaskPlanTemplateLowerId = new GTaskPlanTemplateLowerId(templateLLSN, businessUnit);
    }
    public GTaskPlanTemplateLower(long templateLLSN, String businessUnit, long templateULSN, String taskCode, String taskDesc, Long taskPlanMtsn, long attachGrpTaskPlan, String stringTaskPlanMtsn,String whoModified, Date dateModified, Long taskSequence, String assignTo) {
       this.templateLLSN = templateLLSN;
       this.businessUnit = businessUnit;
       this.templateULSN = templateULSN;
       this.taskCode = taskCode;
       this.taskDesc = taskDesc;
       this.taskPlanMtsn = taskPlanMtsn;
       this.attachGrpTaskPlan = attachGrpTaskPlan;
       this.whoModified = whoModified;
       this.dateModified = dateModified;
       this.taskSequence = taskSequence;
       this.assignTo = assignTo;
       this.stringTaskPlanMtsn = stringTaskPlanMtsn;
        this.gTaskPlanTemplateLowerId = new GTaskPlanTemplateLowerId(templateLLSN, businessUnit);
    }

    public GTaskPlanTemplateLowerId getgTaskPlanTemplateLowerId() {
        return gTaskPlanTemplateLowerId;
    }

    public void setgTaskPlanTemplateLowerId(GTaskPlanTemplateLowerId gTaskPlanTemplateLowerId) {
        this.gTaskPlanTemplateLowerId = gTaskPlanTemplateLowerId;
        this.templateLLSN = this.gTaskPlanTemplateLowerId.getTemplateLLSN();
        this.businessUnit = this.gTaskPlanTemplateLowerId.getBusinessUnit();
    }

    public long getTemplateLLSN() {
        return templateLLSN;
    }

    public void setTemplateLLSN(long templateLLSN) {
        this.templateLLSN = templateLLSN;
        this.gTaskPlanTemplateLowerId.setTemplateLLSN(templateLLSN);
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.gTaskPlanTemplateLowerId.setBusinessUnit(businessUnit);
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

    public String getStringTaskPlanMtsn() {
        return stringTaskPlanMtsn;
    }

    public void setStringTaskPlanMtsn(String stringTaskPlanMtsn) {
        this.stringTaskPlanMtsn = stringTaskPlanMtsn;
    }

    public String getOrigBusinessUnit() {
        return origBusinessUnit;
    }

    public void setOrigBusinessUnit(String origBusinessUnit) {
        this.origBusinessUnit = origBusinessUnit;
    }
}