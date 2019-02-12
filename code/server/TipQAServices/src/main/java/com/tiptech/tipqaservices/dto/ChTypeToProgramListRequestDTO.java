// LINT_TAG 3C2A666AA90EC54B8558EB1B217B2078FAA8C85D78EAFBA6DC5E05E2C95B3B20
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProgramListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
