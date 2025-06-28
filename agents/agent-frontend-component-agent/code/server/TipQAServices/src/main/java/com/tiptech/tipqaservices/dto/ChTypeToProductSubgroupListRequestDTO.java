// LINT_TAG AC1A9F8E4692D6A92861CFBBD722346830269C1293FF0905839881D028A9193A
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProductSubgroupListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
