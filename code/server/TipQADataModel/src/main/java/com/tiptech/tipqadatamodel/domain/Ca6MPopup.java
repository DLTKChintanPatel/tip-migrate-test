// LINT_TAG 438AA7AF52AD36E878935F691E55E2AB36E4350969298EF6C3A2DEBC6B7CC9B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import java.util.Date;

/**
 *
 * @author mwi
 */
public class Ca6MPopup extends DomainBase {
    private long casn;
    private String caLetter;
    private Long caLetterOrd;
    private Long primaryCause;
    private Long secondaryCause;
    private Long tertiaryCause;
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateModified;
    private String businessUnit;
    private long ca6MPopupPk;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }

    public Long getCaLetterOrd() {
        return caLetterOrd;
    }

    public void setCaLetterOrd(Long caLetterOrd) {
        this.caLetterOrd = caLetterOrd;
    }

    public Long getPrimaryCause() {
        return primaryCause;
    }

    public void setPrimaryCause(Long primaryCause) {
        this.primaryCause = primaryCause;
    }

    public Long getSecondaryCause() {
        return secondaryCause;
    }

    public void setSecondaryCause(Long secondaryCause) {
        this.secondaryCause = secondaryCause;
    }

    public Long getTertiaryCause() {
        return tertiaryCause;
    }

    public void setTertiaryCause(Long tertiaryCause) {
        this.tertiaryCause = tertiaryCause;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCa6MPopupPk() {
        return ca6MPopupPk;
    }

    public void setCa6MPopupPk(long ca6MPopupPk) {
        this.ca6MPopupPk = ca6MPopupPk;
    }
}
