// LINT_TAG 71ACC5B12F832764B0EC359A602D795B7E75897BF42B334DFF0DE4B438CAAEE9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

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
     private Date dateModified;

    public GTaskPlanTemplateUpper() {
    }

	
    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String rStatus, String businessUnit, String appliesToDM) {
        this.templateULSN = templateULSN;
        this.templateName = templateName;
        this.RStatus = rStatus;
        this.businessUnit = businessUnit;
        this.appliesToDM = appliesToDM;
    }
    public GTaskPlanTemplateUpper(long templateULSN, String templateName, String templateDesc, String RStatus, String businessUnit, String appliesToDM) {
       this.templateULSN = templateULSN;
       this.templateName = templateName;
       this.templateDesc = templateDesc;
       this.RStatus = RStatus;
       this.businessUnit = businessUnit;
       this.appliesToDM = appliesToDM;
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
    
}
