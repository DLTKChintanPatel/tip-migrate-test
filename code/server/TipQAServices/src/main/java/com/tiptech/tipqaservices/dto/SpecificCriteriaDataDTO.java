// LINT_TAG 3EBF6D05DA943D0D16BF51F039FC2403B26B70105562C820C2D007B721F48F8E
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author mwi
 */
public class SpecificCriteriaDataDTO {
    private String measurementType;
    private Long critSn;

    public String getMeasurementType() {
        return measurementType;
    }

    public void setMeasurementType(String measurementType) {
        this.measurementType = measurementType;
    }

    public Long getCritSn() {
        return critSn;
    }

    public void setCritSn(Long critSn) {
        this.critSn = critSn;
    }    
}
