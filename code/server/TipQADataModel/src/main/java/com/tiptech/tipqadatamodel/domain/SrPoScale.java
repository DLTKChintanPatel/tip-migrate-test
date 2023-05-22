/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.domain;


public class SrPoScale extends SrBaseScale {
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
