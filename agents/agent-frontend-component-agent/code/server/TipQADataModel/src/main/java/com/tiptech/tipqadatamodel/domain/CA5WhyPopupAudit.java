package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class CA5WhyPopupAudit extends DomainBase {
    private long ca5WhyPopupAuditPk;
    private String businessUnit;
    private long ca5WhyPopupPk;
    private String caLetter;
    private long casn;
    private long caLetterOrd;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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

    public long getCa5WhyPopupPk() {
        return ca5WhyPopupPk;
    }

    public void setCa5WhyPopupPk(long ca5WhyPopupPk) {
        this.ca5WhyPopupPk = ca5WhyPopupPk;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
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

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public Long getRootCauseMtsn() {
        return rootCauseMtsn;
    }

    public void setRootCauseMtsn(Long rootCauseMtsn) {
        this.rootCauseMtsn = rootCauseMtsn;
    }

    public Long getWhy2Mtsn() {
        return why2Mtsn;
    }

    public void setWhy2Mtsn(Long why2Mtsn) {
        this.why2Mtsn = why2Mtsn;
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



    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Long getWhy1Mtsn() {
        return why1Mtsn;
    }

    public void setWhy1Mtsn(Long why1Mtsn) {
        this.why1Mtsn = why1Mtsn;
    }

    public Long getWhy3Mtsn() {
        return why3Mtsn;
    }

    public void setWhy3Mtsn(Long why3Mtsn) {
        this.why3Mtsn = why3Mtsn;
    }

    public long getCa5WhyPopupAuditPk() {
        return ca5WhyPopupAuditPk;
    }

    public void setCa5WhyPopupAuditPk(long ca5WhyPopupAuditPk) {
        this.ca5WhyPopupAuditPk = ca5WhyPopupAuditPk;
    }
}
