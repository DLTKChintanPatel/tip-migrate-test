// LINT_TAG E0DDEAE5905A94AD105753B6F57781090A5CEF3AC9606DC50CEB52D8228E7E50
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
@Table(name = "G_TASK_PLAN_TEMPLATE_UPPER")
public class GTaskPlanTemplateUpper extends DomainBase {
    @EmbeddedId
    private GTaskPlanTemplateUpperId gTaskPlanTemplateUpperId;
     @Transient
     private long templateULSN;
     @Column(name = "TEMPLATE_NAME", nullable = false, length = 30)
     private String templateName;
     @Column(name = "TEMPLATE_DESC", length = 80)
     private String templateDesc;
     @Column(name = "R_STATUS", nullable = false, length = 1)
     private String RStatus;
     @Transient
     private String businessUnit;
     @Column(name = "APPLIES_TO_DM", nullable = false, length = 1)
     private String appliesToDM;
     @JsonSerialize(using= UTCDateSerializer.class)
     @JsonDeserialize(using= UTCDateDeserializer.class)
     @Column(name = "DATE_MODIFIED", length = 7)
     private Date dateModified;
     @Column(name = "WHO_MODIFIED", length = 8)
     private String whoModified;
     @Column(name = "APPLIES_TO_APQ", length = 1)
     private String appliesToAPQ;
     @Column(name = "APPLIES_TO_CM", length = 1)
     private String appliesToCM;
     @Transient
     private List<GTaskPlanTemplateLower> gtaskPlanTemplateLower;

    public GTaskPlanTemplateUpper() {
        this.gTaskPlanTemplateUpperId = new GTaskPlanTemplateUpperId();
    }
	
    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String RStatus, String businessUnit, String appliesToDM) {
        this.templateULSN = templateULSN;
        this.templateName = templateName;
        this.RStatus = RStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
        this.gTaskPlanTemplateUpperId = new GTaskPlanTemplateUpperId(templateULSN, businessUnit);
    }
    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String templateDesc, String RStatus, String businessUnit, String appliesToDM,List<GTaskPlanTemplateLower> gtaskPlanTemplateLower) {
       this.templateULSN = templateULSN;
       this.templateName = templateName;
       this.templateDesc = templateDesc;
       this.RStatus = RStatus;
       this.businessUnit = businessUnit;
       this.appliesToDM = appliesToDM;
       this.gtaskPlanTemplateLower = gtaskPlanTemplateLower;
       this.gTaskPlanTemplateUpperId = new GTaskPlanTemplateUpperId(templateULSN, businessUnit);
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
        this.gTaskPlanTemplateUpperId = new GTaskPlanTemplateUpperId(templateULSN, businessUnit);
    }

    public GTaskPlanTemplateUpperId getgTaskPlanTemplateUpperId() {
        return gTaskPlanTemplateUpperId;
    }

    public void setgTaskPlanTemplateUpperId(GTaskPlanTemplateUpperId gTaskPlanTemplateUpperId) {
        this.gTaskPlanTemplateUpperId = gTaskPlanTemplateUpperId;
        this.templateULSN = this.gTaskPlanTemplateUpperId.getTemplateULSN();
        this.businessUnit = this.gTaskPlanTemplateUpperId.getBusinessUnit();
    }

    public long getTemplateULSN() {
        return templateULSN;
    }

    public void setTemplateULSN(long templateULSN) {
        this.templateULSN = templateULSN;
        this.gTaskPlanTemplateUpperId.setTemplateULSN(templateULSN);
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
        this.gTaskPlanTemplateUpperId.setBusinessUnit(businessUnit);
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

    public String getAppliesToCM() {
        return appliesToCM;
    }

    public void setAppliesToCM(String appliesToCM) {
        this.appliesToCM = appliesToCM;
    }
}