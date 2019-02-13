// LINT_TAG A20ABAC57E171FFC5AF03C5F76F34DC30329A6F7073E76FD9066306CDF7771E9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ChTypeToProgramListRequestDTO extends BaseRequestDTO {
    private String chType;

    public String getChType() {
        return chType;
    }

    public void setChType(String chType) {
        this.chType = chType;
    }
}
