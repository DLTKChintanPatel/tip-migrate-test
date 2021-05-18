// LINT_TAG F7131BB5877F1D63870B744EA475CD899DC83C36F3842FFC3EDAB0BEFCF3260B

package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;


public class FmeAging extends DomainBase {
    private Long fmesn;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date actionDate;
    private String beforeStat;
    private String afterStat;
    private String afterResp;
    private String afterDept;
    private String actionBy;
    private String revision;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date prevActionDate;
    private Long delayMin;
    private Long agingMtsn;
    private Long attachmentGrp;
    private String businessUnit;
    private long fmeAgingPk;

    public Long getFmesn() {
        return fmesn;
    }

    public void setFmesn(Long fmesn) {
        this.fmesn = fmesn;
    }

    public Date getActionDate() {
        return actionDate;
    }

    public void setActionDate(Date actionDate) {
        this.actionDate = actionDate;
    }

    public String getBeforeStat() {
        return beforeStat;
    }

    public void setBeforeStat(String beforeStat) {
        this.beforeStat = beforeStat;
    }

    public String getAfterStat() {
        return afterStat;
    }

    public void setAfterStat(String afterStat) {
        this.afterStat = afterStat;
    }

    public String getAfterResp() {
        return afterResp;
    }

    public void setAfterResp(String afterResp) {
        this.afterResp = afterResp;
    }

    public String getAfterDept() {
        return afterDept;
    }

    public void setAfterDept(String afterDept) {
        this.afterDept = afterDept;
    }

    public String getActionBy() {
        return actionBy;
    }

    public void setActionBy(String actionBy) {
        this.actionBy = actionBy;
    }

    public String getRevision() {
        return revision;
    }

    public void setRevision(String revision) {
        this.revision = revision;
    }

    public Date getPrevActionDate() {
        return prevActionDate;
    }

    public void setPrevActionDate(Date prevActionDate) {
        this.prevActionDate = prevActionDate;
    }

    public Long getDelayMin() {
        return delayMin;
    }

    public void setDelayMin(Long delayMin) {
        this.delayMin = delayMin;
    }

    public Long getAgingMtsn() {
        return agingMtsn;
    }

    public void setAgingMtsn(Long agingMtsn) {
        this.agingMtsn = agingMtsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getFmeAgingPk() {
        return fmeAgingPk;
    }

    public void setFmeAgingPk(long fmeAgingPk) {
        this.fmeAgingPk = fmeAgingPk;
    }

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }
}
