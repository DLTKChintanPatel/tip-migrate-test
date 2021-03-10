// LINT_TAG 484E4ACCEC6B354BCB18F123965CC01A3A6A95425C3947F883798C363BDD1A34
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
import java.util.List;

/**
 *
 * @author Ryali
 */
public class FmeTaskPlanTemplateUpper extends DomainBase {


     private long templateULSN;
     private String templateName;
     private String templateDesc;
     private String RStatus;
     private String businessUnit;
     @JsonSerialize(using= JsonDateDetailedSerializer.class)
     @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
     private Date dateModified;
     private String whoModified;
     private String appliesToFME;
     private List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLower;

    public FmeTaskPlanTemplateUpper() {
    }

    public long getTemplateULSN() {
        return templateULSN;
    }

    public void setTemplateULSN(long templateULSN) {
        this.templateULSN = templateULSN;
    }

    public String getTemplateName() {
        return templateName;
    }

    public void setTemplateName(String templateName) {
        this.templateName = templateName;
    }

    public String getTemplateDesc() {
        return templateDesc;
    }

    public void setTemplateDesc(String templateDesc) {
        this.templateDesc = templateDesc;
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

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getAppliesToFME() {
        return appliesToFME;
    }

    public void setAppliesToFME(String appliesToFME) {
        this.appliesToFME = appliesToFME;
    }

    public List<FmeTaskPlanTemplateLower> getFmeTaskPlanTemplateLower() {
        return fmeTaskPlanTemplateLower;
    }

    public void setFmeTaskPlanTemplateLower(List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLower) {
        this.fmeTaskPlanTemplateLower = fmeTaskPlanTemplateLower;
    }
}
