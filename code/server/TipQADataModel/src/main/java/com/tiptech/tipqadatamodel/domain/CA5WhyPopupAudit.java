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
@Table(name = "CA_5WHY_POPUP_AUDIT")
public class CA5WhyPopupAudit extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_5WHY_POPUP_AUDIT_PK")
    private long ca5WhyPopupAuditPk;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "CA_5WHY_POPUP_PK")
    private long ca5WhyPopupPk;
    @Column(name = "CA_LETTER", nullable = false, length = 2)
    private String caLetter;
    @Column(name = "CASN", nullable = false)
    private long casn;
    @Column(name = "CA_LETTER_ORD")
    private long caLetterOrd;

    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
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