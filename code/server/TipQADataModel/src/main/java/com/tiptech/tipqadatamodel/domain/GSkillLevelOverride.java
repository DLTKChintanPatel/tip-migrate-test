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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rs
 */
@Entity
@Table(name = "G_SKILL_LEVEL_OVERRIDE")
public class GSkillLevelOverride extends DomainBase{
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "SKILL_LEVEL_OVR_PK")
    private long skillLevelOvrPk;
    @Column(name = "MOD_LINK_FROM", nullable = false, length = 20)
    private String modLinkFrom;
    @Column(name = "MOD_LINK_PK", nullable = false)
    private Long modLinkPk;
    @Column(name = "MOD_LINK_REV")
    private Long modLinkRev;
    @Column(name = "OVERRIDE_MTSN", nullable = false)
    private Long overrideMtsn;
    @Column(name = "OVERRIDE_ATTACHMENT_GRP", nullable = false)
    private Long overrideAttachmentGrp;
    @Column(name = "WHO_APPROVED", nullable = false, length = 8)
    private String whoApproved;
    @Column(name = "OVERRIDDEN_FOR", nullable = false, length = 8)
    private String overriddenFor;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_APPROVED", nullable = false, length = 7)
    private Date dateApproved;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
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