// LINT_TAG CF68496ED30E97E0F6317F2098ADB572C9B359AD9C40007A61F6974CA573B50C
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
