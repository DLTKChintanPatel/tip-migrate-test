// LINT_TAG 5FDE3172E27DF6463B0769887D06C6C61620BFFE4404F5060C98FA920DBD58A2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author Ryali
 */
public class GTaskPlanTemplateLower extends DomainBase {


     private long templateLLSN;
     private String businessUnit;
     private long templateULSN;
     private String taskCode;
     private String taskDesc;
     private Long taskPlanMTSN;
     private long attachGrpTaskPlan;
     private String whoModified;
     @JsonSerialize(using=JsonDateSerializer.class)
     @JsonDeserialize(using=JsonDateDeserializer.class)
     private Date dateModified;
     private Long taskSequence;
     private String assignTo;
     private String stringTaskPlanMTSN;

    public GTaskPlanTemplateLower() {
    }

	
    public GTaskPlanTemplateLower(long templateLLSN, long templateULSN, String businessUnit, long attachGrpTaskPlan) {
        this.templateLLSN = templateLLSN;
        this.templateULSN = templateULSN;
        this.businessUnit = businessUnit;
        this.attachGrpTaskPlan = attachGrpTaskPlan;
    }
    public GTaskPlanTemplateLower(long templateLLSN, String businessUnit, long templateULSN, String taskCode, String taskDesc, Long taskPlanMTSN, long attachGrpTaskPlan, String stringTaskPlanMTSN,String whoModified, Date dateModified, Long taskSequence, String assignTo) {
       this.templateLLSN = templateLLSN;
       this.businessUnit = businessUnit;
       this.templateULSN = templateULSN;
       this.taskCode = taskCode;
       this.taskDesc = taskDesc;
       this.taskPlanMTSN = taskPlanMTSN;
       this.attachGrpTaskPlan = attachGrpTaskPlan;
       this.whoModified = whoModified;
       this.dateModified = dateModified;
       this.taskSequence = taskSequence;
       this.assignTo = assignTo;
       this.stringTaskPlanMTSN = stringTaskPlanMTSN;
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

    public Long getTaskPlanMTSN() {
        return taskPlanMTSN;
    }

    public void setTaskPlanMTSN(Long taskPlanMTSN) {
        this.taskPlanMTSN = taskPlanMTSN;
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

    public String getStringTaskPlanMTSN() {
        return stringTaskPlanMTSN;
    }

    public void setStringTaskPlanMTSN(String stringTaskPlanMTSN) {
        this.stringTaskPlanMTSN = stringTaskPlanMTSN;
    }
    
    
    
}
