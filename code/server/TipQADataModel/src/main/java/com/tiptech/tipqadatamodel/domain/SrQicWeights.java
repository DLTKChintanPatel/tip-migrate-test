// LINT_TAG 6E90C8F877407D99AEF8E16C0324DEEF0AF13427954A48AE24F60A49DE162974
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "SR_QIC_WEIGHTS")
public class SrQicWeights extends DomainBase{
    @EmbeddedId
    private SrQicWeightsId srQicWeightsId;
    @Transient
    private String qicCode;
    @Column(name = "QIC_WEIGHT", nullable = false)
    private Long qicWeight;
    @Transient
    private String businessUnit;
    @Transient
    private String srCategory;

    public SrQicWeights() {
        this.srQicWeightsId = new SrQicWeightsId();
    }

    public SrQicWeightsId getSrQicWeightsId() {
        return srQicWeightsId;
    }

    public void setSrQicWeightsId(SrQicWeightsId srQicWeightsId) {
        this.srQicWeightsId = srQicWeightsId;
        this.setBusinessUnit(srQicWeightsId.getBusinessUnit());
        this.setQicCode(srQicWeightsId.getQicCode());
        this.setSrCategory(srQicWeightsId.getSrCategory());
    }

    public String getQicCode() {
        return qicCode;
    }

    public void setQicCode(String qicCode) {
        this.qicCode = qicCode;
        this.srQicWeightsId.setQicCode(qicCode);
    }

    public Long getQicWeight() {
        return qicWeight == null ? 0 : qicWeight;
    }

    public void setQicWeight(Long qicWeight) {
        this.qicWeight = qicWeight;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
        this.srQicWeightsId.setBusinessUnit(businessUnit);
    }

    public String getSrCategory() {
        return srCategory;
    }

    public void setSrCategory(String srCategory) {
        this.srCategory = srCategory;
        this.srQicWeightsId.setSrCategory(srCategory);
    }

    public String getRecordBusinessUnitKey() {
        return srCategory + '-' + businessUnit;
    }
}