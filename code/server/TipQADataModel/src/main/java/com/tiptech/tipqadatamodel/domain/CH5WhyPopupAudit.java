package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;

public class CH5WhyPopupAudit extends DomainBase {
    private String businessUnit;

    private long cH5WhyPopupAuditPk;
    private long cH5WhyPopupPk;
    private String chLetter;
    private long chsn;
    private long chLetterOrd;
    @JsonSerialize(using=UTCDateSerializer.class)
    @JsonDeserialize(using=UTCDateDeserializer.class)
    private Date dateModified;
    private String RStatus;
    private long revision;
    private String whoModified;
    private Long rootCauseMtsn;
    private Long why1Mtsn;
    private Long why2Mtsn;
    private Long why3Mtsn;
    private Long why4Mtsn;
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
