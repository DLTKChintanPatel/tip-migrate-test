// LINT_TAG 3C924C8E4CC7867FB874E9A9126D4228686E1B31C82D12702E4BC6652F8B529E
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
