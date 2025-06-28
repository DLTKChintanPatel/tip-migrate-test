// LINT_TAG 6691845F6CE23E922F799CE9ACF1729C4A3ECCF380611D3660F849EDE8499294
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class NcSerialListRequestDTO extends BaseRequestDTO{
    private String partNumber;
    private List<String> serialList;

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public List<String> getSerialList() {
        return serialList;
    }
    public void setSerialList(List<String> serialList) {
        this.serialList = serialList;
    }
}


