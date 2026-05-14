// LINT_TAG E973B9DBDEB46174C362D80A6B64CDA866C490EE1742FEAB40765B13DA4DC61E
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
@Table(name = "G_SAMPLE_PLANS_EXT")
public class GSamplePlansExt extends DomainBase {

    @EmbeddedId
    private GSamplePlansExtId gSamplePlansExtId;
    @Transient
    private long GSamplePlansPk;
    @Transient
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_REVISED", nullable = false, length = 7)
    private Date dateRevised;
    @Transient
    private String businessUnit;

    public GSamplePlansExt() {
        this.gSamplePlansExtId = new GSamplePlansExtId();
    }

    public GSamplePlansExt(long GSamplePlansPk, String revisedBy, Date dateRevised, String businessUnit) {
        this.GSamplePlansPk = GSamplePlansPk;
        this.revisedBy = revisedBy;
        this.dateRevised = dateRevised;
        this.businessUnit = businessUnit;
        this.gSamplePlansExtId = new GSamplePlansExtId(revisedBy, businessUnit, GSamplePlansPk);
    }

    public long getGSamplePlansPk() {
        return GSamplePlansPk;
    }

    public void setGSamplePlansPk(long GSamplePlansPk) {
        this.GSamplePlansPk = GSamplePlansPk;
        this.gSamplePlansExtId.setGSamplePlansPk(GSamplePlansPk);
    }

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
        this.gSamplePlansExtId.setRevisedBy(revisedBy);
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
        this.gSamplePlansExtId.setBusinessUnit(businessUnit);
    }

    public GSamplePlansExtId getgSamplePlansExtId() {
        return gSamplePlansExtId;
    }

    public void setgSamplePlansExtId(GSamplePlansExtId gSamplePlansExtId) {
        this.gSamplePlansExtId = gSamplePlansExtId;
        this.revisedBy = this.gSamplePlansExtId.getRevisedBy();
        this.businessUnit = this.gSamplePlansExtId.getBusinessUnit();
        this.GSamplePlansPk = this.gSamplePlansExtId.getGSamplePlansPk();
    }
}