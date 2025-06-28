// LINT_TAG FB3D8F3CEB03AD42925A3E23BDB623097A763E2A9A728BED6DE2ADE0522C18B8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToCauseCodeListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
