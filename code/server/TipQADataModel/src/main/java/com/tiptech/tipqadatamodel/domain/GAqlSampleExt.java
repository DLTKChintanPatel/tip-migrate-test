// LINT_TAG 4E9739168AF9FB41521FAA925BFD7AC28F23AE296FBCEB3EDCE680770B52134F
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
@Table(name = "G_AQL_SAMPLE_EXT")
public class GAqlSampleExt extends DomainBase {

    @EmbeddedId
    private GAqlSampleExtId gAqlSampleExtId;
    @Transient
    private long gAqlSamplePk;
    @Transient
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Transient
    private String businessUnit;

    public GAqlSampleExt() {
        this.gAqlSampleExtId = new GAqlSampleExtId();
    }

    public GAqlSampleExt(long gAqlSamplePk, String revisedBy, Date dateRevised, String businessUnit) {
        this.gAqlSamplePk = gAqlSamplePk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gAqlSampleExtId = new GAqlSampleExtId();
        this.gAqlSampleExtId.setgAqlSamplePk(gAqlSamplePk);
        this.gAqlSampleExtId.setRevisedBy(revisedBy);
        this.gAqlSampleExtId.setBusinessUnit(businessUnit);
    }

    public GAqlSampleExtId getgAqlSampleExtId() {
        return gAqlSampleExtId;
    }

    public void setgAqlSampleExtId(GAqlSampleExtId gAqlSampleExtId) {
        this.gAqlSampleExtId = gAqlSampleExtId;
        this.gAqlSamplePk = gAqlSampleExtId.getgAqlSamplePk();
        this.revisedBy = gAqlSampleExtId.getRevisedBy();
        this.businessUnit = gAqlSampleExtId.getBusinessUnit();
    }

    public long getgAqlSamplePk() {
        return gAqlSamplePk;
    }

    public void setgAqlSamplePk(long gAqlSamplePk) {
        this.gAqlSamplePk = gAqlSamplePk;
        this.gAqlSampleExtId.setgAqlSamplePk(gAqlSamplePk);
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
        this.gAqlSampleExtId.setRevisedBy(revisedBy);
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
        this.gAqlSampleExtId.setBusinessUnit(businessUnit);
    }
}