// LINT_TAG E36B1A5257665C79E98427A5959C13461A87E2C916D1C03E34A900A9CE977D36
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class LogEventSummaryUpdateRequestDTO extends BaseRequestDTO{
    private String partNumber;
    private String serialNumber;
    private Long intervalItemHours;
    private String incrIntervalItemUse;
    private String resetIntervalHours;
    private String resetIntervalUse;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public Long getIntervalItemHours() {
        return intervalItemHours;
    }

    public void setIntervalItemHours(Long intervalItemHours) {
        this.intervalItemHours = intervalItemHours;
    }

    public String getIncrIntervalItemUse() {
        return incrIntervalItemUse;
    }

    public void setIncrIntervalItemUse(String incrIntervalItemUse) {
        this.incrIntervalItemUse = incrIntervalItemUse;
    }

    public String getResetIntervalHours() {
        return resetIntervalHours;
    }

    public void setResetIntervalHours(String resetIntervalHours) {
        this.resetIntervalHours = resetIntervalHours;
    }

    public String getResetIntervalUse() {
        return resetIntervalUse;
    }

    public void setResetIntervalUse(String resetIntervalUse) {
        this.resetIntervalUse = resetIntervalUse;
    }
}
