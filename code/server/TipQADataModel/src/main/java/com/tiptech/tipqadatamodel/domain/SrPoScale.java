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
@Table(name = "SR_PO_SCALE")
public class SrPoScale extends SrBaseScale {
    @EmbeddedId
    private SrPoScaleId srPoScaleId;

    public SrPoScale() {
        super();
        this.srPoScaleId = new SrPoScaleId();
    }

    public SrPoScaleId getSrPoScaleId() {
        return srPoScaleId;
    }

    public void setSrPoScaleId(SrPoScaleId srPoScaleId) {
        this.srPoScaleId = srPoScaleId;
        this.setBusinessUnit(srPoScaleId.getBusinessUnit());
        this.setSrCategory(srPoScaleId.getSrCategory());
        this.setDaysEarlyLate(srPoScaleId.getDaysEarlyLate());
    }

    @Override
    public void setDaysEarlyLate(long daysEarlyLate) {
        super.setDaysEarlyLate(daysEarlyLate);
        this.srPoScaleId.setDaysEarlyLate(daysEarlyLate);
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        super.setBusinessUnit(businessUnit);
        this.srPoScaleId.setBusinessUnit(businessUnit);
    }

    @Override
    public void setSrCategory(String srCategory) {
        super.setSrCategory(srCategory);
        this.srPoScaleId.setSrCategory(srCategory);
    }
}