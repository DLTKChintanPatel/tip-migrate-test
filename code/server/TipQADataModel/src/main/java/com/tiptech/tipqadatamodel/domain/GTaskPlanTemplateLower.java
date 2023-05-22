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

/**
 *
 * @author Ryali
 */
public class GTaskPlanTemplateLower extends DomainBase {
    private GTaskPlanTemplateLowerId gTaskPlanTemplateLowerId;
     private long templateLLSN;
     private String businessUnit;
     private long templateULSN;
     private String taskCode;
     private String taskDesc;
     private Long taskPlanMtsn;
     private long attachGrpTaskPlan;
     private String whoModified;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date dateModified;
     private Long taskSequence;
     private String assignTo;
     private String stringTaskPlanMtsn;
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
