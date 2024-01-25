// LINT_TAG 96C78F94F4BB2BD71CA0858383E387640EC8E1E314B65AC2F2B19889F9A08060

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class IPInspectionTraceHistRequestDTO extends BaseRequestDTO{
    private String serialNumber;
    private String partNumber; 
    private String workOrder;

    public IPInspectionTraceHistRequestDTO() {
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getWorkOrder() {
        return workOrder;
    }

    public void setWorkOrder(String workOrder) {
        this.workOrder = workOrder;
    }
    
}
