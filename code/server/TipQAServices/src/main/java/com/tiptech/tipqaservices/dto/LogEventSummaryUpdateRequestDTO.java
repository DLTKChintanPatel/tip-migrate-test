// LINT_TAG 59795F9258337CB4F0F56D1DB43E5EEA8DCFA601F89FA210624D192A3825C8DC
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
    private String resetIntervalItems;
    private String resetIntItemHours;
    private String resetIntItemUse;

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

    public String getResetIntervalItems() {
        return resetIntervalItems;
    }

    public void setResetIntervalItems(String resetIntervalItems) {
        this.resetIntervalItems = resetIntervalItems;
    }

    public String getResetIntItemHours() {
        return resetIntItemHours;
    }

    public void setResetIntItemHours(String resetIntItemHours) {
        this.resetIntItemHours = resetIntItemHours;
    }

    public String getResetIntItemUse() {
        return resetIntItemUse;
    }

    public void setResetIntItemUse(String resetIntItemUse) {
        this.resetIntItemUse = resetIntItemUse;
    }
}
