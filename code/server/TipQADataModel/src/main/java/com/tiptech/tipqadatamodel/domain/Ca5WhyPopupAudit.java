// LINT_TAG FB0301A3601FAABB27DC6BD544C7A080EBA40201DACF478BEC84E2876339FAE1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;
import java.util.Date;

public class Ca5WhyPopupAudit extends DomainBase{
    private long Ca5WhyPopupAuditPk;
    private Long Ca5WhyPopupPk;
    private Long Casn;
    private String caLetter;
    private Long CaLetterOrd;
    private Long revision;
    private String rStatus;
    private String businessUnit;
    private String whoModified;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private Long why1Mtsn;
    private Long why2Mtsn;
    private Long why3Mtsn;
    private Long why4Mtsn;
    private Long why5Mtsn;
    private Long RootCauseMtsn;

    public long getCa5WhyPopupAuditPk() {
        return Ca5WhyPopupAuditPk;
    }

    public void setCa5WhyPopupAuditPk(long Ca5WhyPopupAuditPk) {
        this.Ca5WhyPopupAuditPk = Ca5WhyPopupAuditPk;
    }

    public Long getCa5WhyPopupPk() {
        return Ca5WhyPopupPk;
    }

    public void setCa5WhyPopupPk(Long Ca5WhyPopupPk) {
        this.Ca5WhyPopupPk = Ca5WhyPopupPk;
    }

    public Long getCasn() {
        return Casn;
    }

    public void setCasn(Long Casn) {
        this.Casn = Casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public Long getCaLetterOrd() {
        return CaLetterOrd;
    }

    public void setCaLetterOrd(Long CaLetterOrd) {
        this.CaLetterOrd = CaLetterOrd;
    }

    public Long getRevision() {
        return revision;
    }

    public void setRevision(Long revision) {
        this.revision = revision;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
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

    public Long getRootCauseMtsn() {
        return RootCauseMtsn;
    }

    public void setRootCauseMtsn(Long RootCauseMtsn) {
        this.RootCauseMtsn = RootCauseMtsn;
    }
    
}
