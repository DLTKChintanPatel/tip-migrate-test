// LINT_TAG 6D842A65863FDACE2900B96E0E4B14F161E71D5D8FFFA730A84CEFC0EEF281
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnLogEvent;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author tab
 */
public class CreateLogEventStateDTO extends BaseRequestDTO{
    private String partNumber;
    private String serialNumber;
    private long snLogEventPk;
    private SnLogEvent oldLogEvent;

    public CreateLogEventStateDTO(String partNumber, String serialNumber, String businessUnit) {
        setPartNumber(partNumber);
        setSerialNumber(serialNumber);
        setBusinessUnit(businessUnit);
        setSnLogEventPk(0);
        setOldLogEvent(null);
    }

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

    public long getSnLogEventPk() {
        return snLogEventPk;
    }

    public void setSnLogEventPk(long snLogEventPk) {
        this.snLogEventPk = snLogEventPk;
    }

    public SnLogEvent getOldLogEvent() {
        return oldLogEvent;
    }

    public void setOldLogEvent(SnLogEvent oldLogEvent) {
        this.oldLogEvent = oldLogEvent;
    }
}
