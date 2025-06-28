// LINT_TAG 89A36C6D98CC9B2085043C84BB63D87AD23444F05A5560FA77CC715E5FB42C7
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
