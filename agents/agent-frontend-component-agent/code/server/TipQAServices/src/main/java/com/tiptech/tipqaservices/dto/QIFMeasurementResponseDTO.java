// LINT_TAG 4207111E9D05BF6B46EBEC77D586029B7D49701F886AB0BD87AAB5EC7F2D6BCD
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
