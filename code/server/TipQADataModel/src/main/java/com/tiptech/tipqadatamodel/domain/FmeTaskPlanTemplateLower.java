// LINT_TAG B4AA1B6363BE6AED8480472EEAC23BF85565959E3193007CE6A7D1A0C71AB3E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

/**
 *
 * @author Ryali
 */
public class FmeTaskPlanTemplateLower extends DomainBase {


     private long templateLLSN;
     private String businessUnit;
     private long templateULSN;
     private String item;
     private String functions;
     private String requirements;
     private String whoModified;
     @JsonSerialize(using= JsonDateDetailedSerializer.class)
     @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
     private Date dateModified;
     private Long taskSequence;
     private String assignTo;

    public FmeTaskPlanTemplateLower() {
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

    public String getItem() {
        return item;
    }

    public void setItem(String item) {
        this.item = item;
    }

    public String getFunctions() {
        return functions;
    }

    public void setFunctions(String functions) {
        this.functions = functions;
    }

    public String getRequirements() {
        return requirements;
    }

    public void setRequirements(String requirements) {
        this.requirements = requirements;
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
}
