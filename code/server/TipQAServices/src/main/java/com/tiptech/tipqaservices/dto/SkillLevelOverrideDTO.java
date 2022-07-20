// LINT_TAG A9FD3EA4165B40A8F43922A338D76FD1A8C1DEAB4C5F749750DE8A1A2AB08506
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Date;


public class SkillLevelOverrideDTO {
    
    private String modLinkFrom;
    private Long modLinkPk;
    private Long modLinkRev;
    private Long overrideMtsn;
    private Long overrideAttachmentGrp;
    private String whoApproved;
    private String overriddenFor;
    private Date dateApproved;
    private String businessUnit;
    private String comments;

    private String module;

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public Long getModLinkPk() {
        return modLinkPk;
    }

    public void setModLinkPk(Long modLinkPk) {
        this.modLinkPk = modLinkPk;
    }

    public Long getModLinkRev() {
        return modLinkRev;
    }

    public void setModLinkRev(Long modLinkRev) {
        this.modLinkRev = modLinkRev;
    }

    public Long getOverrideMtsn() {
        return overrideMtsn;
    }

    public void setOverrideMtsn(Long overrideMtsn) {
        this.overrideMtsn = overrideMtsn;
    }

    public Long getOverrideAttachmentGrp() {
        return overrideAttachmentGrp;
    }

    public void setOverrideAttachmentGrp(Long overrideAttachmentGrp) {
        this.overrideAttachmentGrp = overrideAttachmentGrp;
    }

    public String getWhoApproved() {
        return whoApproved;
    }

    public void setWhoApproved(String whoApproved) {
        this.whoApproved = whoApproved;
    }

    public String getOverriddenFor() {
        return overriddenFor;
    }

    public void setOverriddenFor(String overriddenFor) {
        this.overriddenFor = overriddenFor;
    }

    public Date getDateApproved() {
        return dateApproved;
    }

    public void setDateApproved(Date dateApproved) {
        this.dateApproved = dateApproved;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getComments() {
        return comments;
    }

    public void setComments(String comments) {
        this.comments = comments;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getModLinkPk() == null || StringHelper.isNullorEmpty(this.getWhoApproved()) || StringHelper.isNullorEmpty(this.getOverriddenFor()) ) {
            String message = "Request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit() 
                    +"\nModLink Pk : " + getModLinkPk()
                    +"\nWho Approved : " + getWhoApproved()
                    +"\nOverridden For : " + getOverriddenFor();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
