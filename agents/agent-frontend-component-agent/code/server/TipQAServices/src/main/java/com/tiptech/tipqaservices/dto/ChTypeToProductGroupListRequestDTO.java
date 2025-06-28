// LINT_TAG B8C7AB3F4DD592CE7D9C71ADA9813CF87500DA6D2838329BFDB1188BA9A5A9C4
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProductGroupListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
