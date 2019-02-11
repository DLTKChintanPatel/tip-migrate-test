// LINT_TAG 3072EBD9D2A8D0D194E32CB3D83DD10A488D0A0FF24A2790FE9B4F6EF67C7220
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
