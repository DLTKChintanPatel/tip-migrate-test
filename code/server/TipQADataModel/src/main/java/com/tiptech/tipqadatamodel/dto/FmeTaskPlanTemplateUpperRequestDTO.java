// LINT_TAG 4E75A593BF0B7F7A6F72C87B49FF8CBA18BA45BA30D91D1BC2BA2005689B42DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.domain.FmeTaskPlanTemplateLower;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;

import java.util.Date;
import java.util.List;

/**
 *
 * @author Vinod Odapally
 */
public class FmeTaskPlanTemplateUpperRequestDTO extends RequestDTO {

    private long templateULSN;
    private String templateName;
    private String templateDesc;
    private String rstatus;
    private String businessUnit;
    private String appliesToFME;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private boolean isDeleted;
    private List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLower;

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

    public String getRstatus() {
        return rstatus;
    }

    public void setRstatus(String rstatus) {
        this.rstatus = rstatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToFME() {
        return appliesToFME;
    }

    public void setAppliesToFME(String appliesToFME) {
        this.appliesToFME = appliesToFME;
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

    public boolean isIsDeleted() {
        return isDeleted;
    }

    public void setIsDeleted(boolean deleted) {
        isDeleted = deleted;
    }

    public List<FmeTaskPlanTemplateLower> getFmeTaskPlanTemplateLower() {
        return fmeTaskPlanTemplateLower;
    }

    public void setFmeTaskPlanTemplateLower(List<FmeTaskPlanTemplateLower> fmeTaskPlanTemplateLower) {
        this.fmeTaskPlanTemplateLower = fmeTaskPlanTemplateLower;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if (org.apache.commons.lang3.StringUtils.isEmpty(businessUnit)) {
            message = addMessage(message, "\nBusiness Unit : ");
            message.append(businessUnit);
        }
        return message;
    }

}
