// LINT_TAG 3DBBC34333BAE8D25AC44E1CB551073D102ACB3E7B110D8B803E3BB8F1706F2

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ApqListResultDTO;
import java.util.List;

public class ApqListResponseDTO extends BaseDTO {
    
    private List<ApqListResultDTO> apqResultDTOList;

    public List<ApqListResultDTO> getApqResultDTOList() {
        return apqResultDTOList;
    }

    public void setApqResultDTOList(List<ApqListResultDTO> apqResultDTOList) {
        this.apqResultDTOList = apqResultDTOList;
    }
}
