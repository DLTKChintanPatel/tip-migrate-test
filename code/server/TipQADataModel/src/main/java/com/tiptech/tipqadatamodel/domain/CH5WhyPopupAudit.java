package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "CH_5WHY_POPUP_AUDIT")
public class CH5WhyPopupAudit extends DomainBase {
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CH_5WHY_POPUP_AUDIT_PK")
    private long cH5WhyPopupAuditPk;
    @Column(name = "CH_5WHY_POPUP_PK")
    private long cH5WhyPopupPk;
    @Column(name = "CH_LETTER", nullable = false, length = 2)
    private String chLetter;
    @Column(name = "CHSN", nullable = false)
    private long chsn;
    @Column(name = "CH_LETTER_ORD")
    private long chLetterOrd;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "R_STATUS", nullable = false, length = 1)
    private String RStatus;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @Column(name = "ROOT_CAUSE_MTSN")
    private Long rootCauseMtsn;
    @Column(name = "WHY_1_MTSN")
    private Long why1Mtsn;
    @Column(name = "WHY_2_MTSN")
    private Long why2Mtsn;
    @Column(name = "WHY_3_MTSN")
    private Long why3Mtsn;
    @Column(name = "WHY_4_MTSN")
    private Long why4Mtsn;
    @Column(name = "WHY_5_MTSN")
    private Long why5Mtsn;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getcH5WhyPopupPk() {
        return cH5WhyPopupPk;
    }

    public void setcH5WhyPopupPk(long cH5WhyPopupPk) {
        this.cH5WhyPopupPk = cH5WhyPopupPk;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public long getChLetterOrd() {
        return chLetterOrd;
    }

    public void setChLetterOrd(long chLetterOrd) {
        this.chLetterOrd = chLetterOrd;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getRootCauseMtsn() {
        return rootCauseMtsn;
    }

    public void setRootCauseMtsn(Long rootCauseMtsn) {
        this.rootCauseMtsn = rootCauseMtsn;
    }

    public Long getWhy1Mtsn() {
        return why1Mtsn;
    }

    public void setWhy1Mtsn(Long why1Mtsn) {
        this.why1Mtsn = why1Mtsn;
    }

    public Long getWhy2Mtsn() {
        return why2Mtsn;
    }

    public void setWhy2Mtsn(Long why2Mtsn) {
        this.why2Mtsn = why2Mtsn;
    }

    public Long getWhy3Mtsn() {
        return why3Mtsn;
    }

    public void setWhy3Mtsn(Long why3Mtsn) {
        this.why3Mtsn = why3Mtsn;
    }

    public Long getWhy4Mtsn() {
        return why4Mtsn;
    }

    public void setWhy4Mtsn(Long why4Mtsn) {
        this.why4Mtsn = why4Mtsn;
    }

    public Long getWhy5Mtsn() {
        return why5Mtsn;
    }

    public void setWhy5Mtsn(Long why5Mtsn) {
        this.why5Mtsn = why5Mtsn;
    }

    public long getcH5WhyPopupAuditPk() {
        return cH5WhyPopupAuditPk;
    }

    public void setcH5WhyPopupAuditPk(long cH5WhyPopupAuditPk) {
        this.cH5WhyPopupAuditPk = cH5WhyPopupAuditPk;
    }
}