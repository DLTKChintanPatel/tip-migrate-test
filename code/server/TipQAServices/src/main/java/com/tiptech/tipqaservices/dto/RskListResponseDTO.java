// LINT_TAG 3DBBC34333BAE8D25AC44E1CB551073D102ACB3E7B110D8B803E3BB8F1706F2

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskListResultDTO;

import java.util.List;

public class RskListResponseDTO extends BaseDTO {
    
    private List<RskListResultDTO> rskResultDTOList;

    public List<RskListResultDTO> getRskResultDTOList() {
        return rskResultDTOList;
    }

    public void setRskResultDTOList(List<RskListResultDTO> rskResultDTOList) {
        this.rskResultDTOList = rskResultDTOList;
    }
}
