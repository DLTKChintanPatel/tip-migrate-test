// LINT_TAG FF450A1D10B084C12E9D8E703AD6954B0410C5B9C5E339124DB6349AE5C9AABA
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
 * @author rs
 */
public class GSkillLevelOverride extends DomainBase{
    private long skillLevelOvrPk;
    private String modLinkFrom;
    private Long modLinkPk;
    private Long modLinkRev;
    private Long overrideMtsn;
    private Long overrideAttachmentGrp;
    private String whoApproved;
    private String overriddenFor;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateApproved;
    private String businessUnit;

    public GSkillLevelOverride() {
    }

    public GSkillLevelOverride(String modLinkFrom, Long modLinkPk, Long modLinkRev, Long overrideMtsn, Long overrideAttachmentGrp, String whoApproved, String overriddenFor, Date dateApproved, String businessUnit) {
        this.modLinkFrom = modLinkFrom;
        this.modLinkPk = modLinkPk;
        this.modLinkRev = modLinkRev;
        this.overrideMtsn = overrideMtsn;
        this.overrideAttachmentGrp = overrideAttachmentGrp;
        this.whoApproved = whoApproved;
        this.overriddenFor = overriddenFor;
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

    public String getOverriddenFor() {
        return overriddenFor;
    }

    public void setOverriddenFor(String overriddenFor) {
        this.overriddenFor = overriddenFor;
    }

    public long getSkillLevelOvrPk() {
        return skillLevelOvrPk;
    }

    public void setSkillLevelOvrPk(long skillLevelOvrPk) {
        this.skillLevelOvrPk = skillLevelOvrPk;
    }
}
