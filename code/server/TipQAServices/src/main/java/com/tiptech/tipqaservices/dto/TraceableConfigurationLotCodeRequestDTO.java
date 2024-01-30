// LINT_TAG 1A00E008E13BC293CA59FBA8BA33B7E91D650A15775D96BF6BE8720BE4736F76
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class TraceableConfigurationLotCodeRequestDTO extends BaseRequestDTO {

    private String serialNumber;
    private String partNumber;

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
}
