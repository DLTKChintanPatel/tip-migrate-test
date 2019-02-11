// LINT_TAG 96E0EC721E9CB94459136CD301C8783A2278A9D1FDDC0C21AFA5F3B32D6A9133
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
