// LINT_TAG BD1B1CDB925C0D709E6495C88A54997BB34ED8C2632EFF942CD19BF529049AED
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class Ch5WhyPopupAudit extends DomainBase {
    
    private long ch5WhyPopupAuditPk;
    private Long ch5WhyPopupPk;
    private long chsn;
    private String chLetter;
    private String businessUnit;
    private Long chLetterOrd;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private long revision;
    private String rStatus;
    private Long rootCauseMtsn;
    private String whoModified;
    private Long why1Mtsn;
    private Long why2Mtsn;
    private Long why3Mtsn;
    private Long why4Mtsn;
    private Long why5Mtsn;

    public long getCh5WhyPopupAuditPk() {
        return ch5WhyPopupAuditPk;
    }

    public void setCh5WhyPopupAuditPk(long ch5WhyPopupAuditPk) {
        this.ch5WhyPopupAuditPk = ch5WhyPopupAuditPk;
    }

    public Long getCh5WhyPopupPk() {
        return ch5WhyPopupPk;
    }

    public void setCh5WhyPopupPk(Long ch5WhyPopupPk) {
        this.ch5WhyPopupPk = ch5WhyPopupPk;
    }

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public Long getChLetterOrd() {
        return chLetterOrd;
    }

    public void setChLetterOrd(Long chLetterOrd) {
        this.chLetterOrd = chLetterOrd;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public Long getRootCauseMtsn() {
        return rootCauseMtsn;
    }

    public void setRootCauseMtsn(Long rootCauseMtsn) {
        this.rootCauseMtsn = rootCauseMtsn;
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
}
