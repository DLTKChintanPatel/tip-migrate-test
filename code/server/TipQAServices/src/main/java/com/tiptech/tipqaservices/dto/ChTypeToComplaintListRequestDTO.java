// LINT_TAG A1C08287A6C7E417CDB1EBA57E8D4840653CA0B2F16DBDE7E3B3AC139488F9EE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToComplaintListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
