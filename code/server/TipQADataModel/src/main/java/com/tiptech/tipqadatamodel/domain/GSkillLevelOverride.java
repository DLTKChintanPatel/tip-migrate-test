// LINT_TAG 73417B27E7D8733FE85803F246EC98D6406B14617188AF848A482FB54B07ADF7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.util.Date;

/**
 *
 * @author rs
 */
public class GSkillLevelOverride extends DomainBase{
    private String modLinkFrom;
    private Long modLinkPk;
    private Long modLinkRev;
    private Long overrideMtsn;
    private Long overrideAttachmentGrp;
    private String whoApproved;
    private Date dateApproved;
    private String businessUnit;

    public GSkillLevelOverride() {
    }

    public GSkillLevelOverride(String modLinkFrom, Long modLinkPk, Long modLinkRev, Long overrideMtsn, Long overrideAttachmentGrp, String whoApproved, Date dateApproved, String businessUnit) {
        this.modLinkFrom = modLinkFrom;
        this.modLinkPk = modLinkPk;
        this.modLinkRev = modLinkRev;
        this.overrideMtsn = overrideMtsn;
        this.overrideAttachmentGrp = overrideAttachmentGrp;
        this.whoApproved = whoApproved;
        this.dateApproved = dateApproved;
        this.businessUnit = businessUnit;
    }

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
    
}
