// LINT_TAG 878AE9B27D8E1D3FFE9F570AF19442AB80D2873D8DC22DE9EC7E6FDAE09ABA9D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToCaTypeListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
