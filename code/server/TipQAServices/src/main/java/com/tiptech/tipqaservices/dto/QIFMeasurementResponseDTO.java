// LINT_TAG 71EB707280ECDE6F288507FD56A866B7301E3CA2870CDE59EFC21142B91070E1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;
import java.util.Map;

/**
 *
 * @author mwi
 */
public class QIFMeasurementResponseDTO {
    private List<QIFMeasurementDataDTO> measurementDataList;
    private Map<String, Long> passQuantities;
    private Map<String, Long> failQuantities;

    public List<QIFMeasurementDataDTO> getMeasurementDataList() {
        return measurementDataList;
    }

    public void setMeasurementDataList(List<QIFMeasurementDataDTO> measurementDataList) {
        this.measurementDataList = measurementDataList;
    }

    public Map<String, Long> getPassQuantities() {
        return passQuantities;
    }

    public void setPassQuantities(Map<String, Long> passQuantities) {
        this.passQuantities = passQuantities;
    }

    public Map<String, Long> getFailQuantities() {
        return failQuantities;
    }

    public void setFailQuantities(Map<String, Long> failQuantities) {
        this.failQuantities = failQuantities;
    }    
}
