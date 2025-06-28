// LINT_TAG E9C582380613EFCDB8ED48E78AB4EF342F0E0CC24C76891055C889ADD6004109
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
public class LogEventListRequestDTO extends BaseRequestDTO{
    private String partNumber;
    private String serialNumber;
    private String workOrder;
    private String eventType;
    private String segment;
    private String segmentResult;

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

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }

    public String getEventType() {
        return eventType;
    }

    public void setEventType(String eventType) {
        this.eventType = eventType;
    }

    public String getSegment() {
        return segment;
    }

    public void setSegment(String segment) {
        this.segment = segment;
    }

    public String getSegmentResult() {
        return segmentResult;
    }

    public void setSegmentResult(String segmentResult) {
        this.segmentResult = segmentResult;
    }
}
