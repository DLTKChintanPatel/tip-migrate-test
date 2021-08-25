// LINT_TAG 261D2CFF2EF29E3D91CFB8204A7C95A4CDE0573E1F77D497CCD8E93C8F8EAF0F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

public class CmAging extends DomainBase {
    private Long cmsn;
    @JsonSerialize(using= JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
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
    private long cmAgingPk;

    public Long getCmsn() {
        return cmsn;
    }

    public void setCmsn(Long cmsn) {
        this.cmsn = cmsn;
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

    public Long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(Long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCmAgingPk() {
        return cmAgingPk;
    }

    public void setCmAgingPk(long cmAgingPk) {
        this.cmAgingPk = cmAgingPk;
    }
}
