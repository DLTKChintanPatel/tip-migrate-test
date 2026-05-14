// LINT_TAG 339A0446384382D8D35CD0FBFFF92E96DF0AE1D0ED65B3339921E20E3BF81B70
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

/**
 *
 * @author rs
 */
@Entity
@Table(name = "G_SAMPLE_LETTERS_EXT")
public class GSampleLettersExt extends DomainBase {

    @EmbeddedId
    private GSampleLettersExtId gSampleLettersExtId;
    @Column(name = "G_SAMPLE_LETTERS_PK", nullable = false)
    private long GSampleLettersPk;
    @Transient
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;

    public GSampleLettersExt() {
        this.gSampleLettersExtId = new GSampleLettersExtId();
    }

    public GSampleLettersExt(long GSampleLettersPk, String revisedBy, Date dateRevised, String businessUnit) {
        this.GSampleLettersPk = GSampleLettersPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gSampleLettersExtId = new GSampleLettersExtId(revisedBy);
    }

    public long getGSampleLettersPk() {
        return GSampleLettersPk;
    }

    public void setGSampleLettersPk(long GSampleLettersPk) {
        this.GSampleLettersPk = GSampleLettersPk;
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
        this.gSampleLettersExtId.setRevisedBy(revisedBy);
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public GSampleLettersExtId getgSampleLettersExtId() {
        return gSampleLettersExtId;
    }

    public void setgSampleLettersExtId(GSampleLettersExtId gSampleLettersExtId) {
        this.gSampleLettersExtId = gSampleLettersExtId;
        this.revisedBy = this.gSampleLettersExtId.getRevisedBy();
    }
}