// LINT_TAG 25F4A3A5586FB1B20E1478FAA21393A38FC16E0FCA1DFB978F22DC1DD0261240
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class RskTypeCaRelationRequestDTO extends BaseRequestDTO{
    private String rskType;
    private long rskTypeRev;
    private String maxRiskImpact;

    public String getRskType() {
        return rskType;
    }

    public void setRskType(String rskType) {
        this.rskType = rskType;
    }

    public RskTypeCaRelationRequestDTO() {
    }

    public RskTypeCaRelationRequestDTO(String rskType) {
        this.rskType = rskType;
    }

    public long getRskTypeRev() {
        return rskTypeRev;
    }

    public void setRskTypeRev(long rskTypeRev) {
        this.rskTypeRev = rskTypeRev;
    }

    public String getMaxRiskImpact() {
        return maxRiskImpact;
    }

    public void setMaxRiskImpact(String maxRiskImpact) {
        this.maxRiskImpact = maxRiskImpact;
    }
}
