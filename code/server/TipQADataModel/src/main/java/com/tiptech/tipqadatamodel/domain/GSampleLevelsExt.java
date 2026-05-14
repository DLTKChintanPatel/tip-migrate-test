// LINT_TAG C544013866F4E2E0DDD5F0B8DCD776109B9D875AC2E1666F4ADC9291DBBF5BE5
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
@Table(name = "G_SAMPLE_LEVELS_EXT")
public class GSampleLevelsExt extends DomainBase {

    @EmbeddedId
    private GSampleLevelsExtId gSampleLevelsExtId;
    @Transient
    private long GSampleLevelsPk;
    @Transient
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Transient
    private String businessUnit;

    public GSampleLevelsExt() {
        this.gSampleLevelsExtId = new GSampleLevelsExtId();
    }

    public GSampleLevelsExt(long GSampleLevelsPk, String revisedBy, Date dateRevised, String businessUnit) {
        this.GSampleLevelsPk = GSampleLevelsPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gSampleLevelsExtId = new GSampleLevelsExtId(revisedBy, businessUnit, GSampleLevelsPk);
    }

    public long getGSampleLevelsPk() {
        return GSampleLevelsPk;
    }

    public void setGSampleLevelsPk(long GSampleLevelsPk) {
        this.GSampleLevelsPk = GSampleLevelsPk;
        this.gSampleLevelsExtId.setGSampleLevelsPk(GSampleLevelsPk);
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
        this.gSampleLevelsExtId.setRevisedBy(revisedBy);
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
        this.gSampleLevelsExtId.setBusinessUnit(businessUnit);
    }

    public GSampleLevelsExtId getgSampleLevelsExtId() {
        return gSampleLevelsExtId;
    }

    public void setgSampleLevelsExtId(GSampleLevelsExtId gSampleLevelsExtId) {
        this.gSampleLevelsExtId = gSampleLevelsExtId;
        this.revisedBy = this.gSampleLevelsExtId.getRevisedBy();
        this.businessUnit = this.gSampleLevelsExtId.getBusinessUnit();
        this.GSampleLevelsPk = this.gSampleLevelsExtId.getGSampleLevelsPk();
    }
}