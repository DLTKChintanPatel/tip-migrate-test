// LINT_TAG EFBDAF4A9233DF17BDED02B57D013B79B5B5AF786141F84066B99B389E6DB828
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
