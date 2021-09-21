// LINT_TAG 7C35852A24B5C61EEA8A7690D8BCBB3E4A9BBA299494B0C49C80160036D1BBC5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CmTypeRequestDTO extends BaseRequestDTO {
    private String type;

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }
}
