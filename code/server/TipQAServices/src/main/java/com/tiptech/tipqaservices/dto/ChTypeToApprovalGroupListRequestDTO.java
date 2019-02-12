// LINT_TAG 297B8B9F19FC7DEA228AF9FE91804955DB3C186B08811ACC6A3CADF2555472B1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToApprovalGroupListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
