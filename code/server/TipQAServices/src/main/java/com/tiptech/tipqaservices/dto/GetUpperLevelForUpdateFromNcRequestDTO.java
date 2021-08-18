// LINT_TAG 7C902017DC8CF06110A3617A96D8679C4DDF9F69DB577A1DE3D31695FBAE8C9C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class GetUpperLevelForUpdateFromNcRequestDTO extends BaseRequestDTO {
    private List<String> serialNumberList;
    private String partNumber;
    private String subAssyPartNumber;
    private String subAssySerialNumber;

    public List<String> getSerialNumberList() {
        return serialNumberList;
    }

    public void setSerialNumberList(List<String> serialNumberList) {
        this.serialNumberList = serialNumberList;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getSubAssyPartNumber() {
        return subAssyPartNumber;
    }

    public void setSubAssyPartNumber(String subAssyPartNumber) {
        this.subAssyPartNumber = subAssyPartNumber;
    }

    public String getSubAssySerialNumber() {
        return subAssySerialNumber;
    }

    public void setSubAssySerialNumber(String subAssySerialNumber) {
        this.subAssySerialNumber = subAssySerialNumber;
    }
}
