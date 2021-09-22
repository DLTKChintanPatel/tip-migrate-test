// LINT_TAG 6F1DD9539221E67E0770EF0207AB7B04962A9A46E73085FA6EDCC6D6A0C8A009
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
import java.util.List;

/**
 *
 * @author Ryali
 */
public class GTaskPlanTemplateUpper extends DomainBase {


     private long templateULSN;
     private String templateName;
     private String templateDesc;
     private String RStatus;
     private String businessUnit;
     private String appliesToDM;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     private Date dateModified;
     private String whoModified;
     private String appliesToAPQ;
     private String appliesToCm;
     private List<GTaskPlanTemplateLower> gtaskPlanTemplateLower;

    public GTaskPlanTemplateUpper() {
    }

	
    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String RStatus, String businessUnit, String appliesToDM) {
        this.templateULSN = templateULSN;
        this.templateName = templateName;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
    }
    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String templateDesc, String RStatus, String businessUnit, String appliesToDM,List<GTaskPlanTemplateLower> gtaskPlanTemplateLower) {
       this.templateULSN = templateULSN;
       this.templateName = templateName;
       this.templateDesc = templateDesc;
       this.RStatus = RStatus;
       this.businessUnit = businessUnit;
       this.appliesToDM = appliesToDM;
       this.gtaskPlanTemplateLower = gtaskPlanTemplateLower;
    }

    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String templateDesc, String RStatus, String businessUnit, String appliesToDM, String appliesToAPQ, List<GTaskPlanTemplateLower> gtaskPlanTemplateLower) {
        this.templateULSN = templateULSN;
        this.templateName = templateName;
        this.templateDesc = templateDesc;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
        this.appliesToAPQ = appliesToAPQ;
        this.gtaskPlanTemplateLower = gtaskPlanTemplateLower;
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

    public String getAppliesToDM() {
        return appliesToDM;
    }

    public void setAppliesToDM(String appliesToDM) {
        this.appliesToDM = appliesToDM;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public List<GTaskPlanTemplateLower> getGtaskPlanTemplateLower() {
        return gtaskPlanTemplateLower;
    }

    public void setGtaskPlanTemplateLower(List<GTaskPlanTemplateLower> gtaskPlanTemplateLower) {
        this.gtaskPlanTemplateLower = gtaskPlanTemplateLower;
    }

    

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public String getAppliesToAPQ() {
        return appliesToAPQ;
    }

    public void setAppliesToAPQ(String appliesToAPQ) {
        this.appliesToAPQ = appliesToAPQ;
    }

    public String getAppliesToCm() {
        return appliesToCm;
    }

    public void setAppliesToCm(String appliesToCm) {
        this.appliesToCm = appliesToCm;
    }
}
