// LINT_TAG C2DD2127E7FE0857B03694E8387283786B030C2DEF5FD4B350E8E6858B1DA18D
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
