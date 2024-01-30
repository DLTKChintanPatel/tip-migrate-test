// LINT_TAG ABC11DCAC5E7F62E2D9403CA54BF6A10D0B92173E7351871D47D45E508BA9975
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class ChTypeListRequestDTO extends BaseRequestDTO{
    private String chType;

    public void setChType(String chType) {
        this.chType = chType;
    }

    public String getChType() {
        return chType;
    }
}
