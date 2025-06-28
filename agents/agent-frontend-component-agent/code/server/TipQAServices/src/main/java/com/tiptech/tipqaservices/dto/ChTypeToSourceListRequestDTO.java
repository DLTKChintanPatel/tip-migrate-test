// LINT_TAG 22A68C7FB5E36C96ABE8DDB157EF5C90F8A8F78766A0ECDF1650FEF8192E6027
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToSourceListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
