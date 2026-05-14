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

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author mwi
 */
@Entity
@Table(name = "CA_6M_POPUP")
public class Ca6MPopup extends DomainBase {
    @Column(name = "CASN")
    private long casn;
    @Column(name = "CA_LETTER", length = 2)
    private String caLetter;
    @Column(name = "CA_LETTER_ORD")
    private Long caLetterOrd;
    @Column(name = "PRIMARY_CAUSE")
    private Long primaryCause;
    @Column(name = "SECONDARY_CAUSE")
    private Long secondaryCause;
    @Column(name = "TERTIARY_CAUSE")
    private Long tertiaryCause;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "CA_6M_POPUP_PK")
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