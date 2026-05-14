// LINT_TAG 62EA9CFE05F4CAF187E41BA54BB167CA32D9637C2E045D69B14CA05ABFF66157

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


@Entity
@Table(name = "FME_AGING")
public class FmeAging extends DomainBase {
    @Column(name = "FMESN")
    private Long fmesn;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "ACTION_DATE", length = 7)
    private Date actionDate;
    @Column(name = "BEFORE_STAT", length = 3)
    private String beforeStat;
    @Column(name = "AFTER_STAT", length = 3)
    private String afterStat;
    @Column(name = "AFTER_RESP", length = 8)
    private String afterResp;
    @Column(name = "AFTER_DEPT", length = 20)
    private String afterDept;
    @Column(name = "ACTION_BY", length = 8)
    private String actionBy;
    @Column(name = "REVISION", length = 2)
    private String revision;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "PREV_ACTION_DATE", length = 7)
    private Date prevActionDate;
    @Column(name = "DELAY_MIN")
    private Long delayMin;
    @Column(name = "AGING_MTSN")
    private Long agingMtsn;
    @Column(name = "ATTACHMENT_GRP")
    private Long attachmentGrp;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "FME_AGING_PK")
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