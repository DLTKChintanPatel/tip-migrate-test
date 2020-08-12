// LINT_TAG 92F8E4B76A8DAB335CF1CB79DF726F028366124CF47A20A3AD45DAEB7F28F1DB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SfeInstructinoDataForGroupManagementResponseDTO extends BaseDTO {
    private List<SFEInstructionDataResponseDTO> responseDTOList;

    public List<SFEInstructionDataResponseDTO> getResponseDTOList() {
        return responseDTOList;
    }

    public void setResponseDTOList(List<SFEInstructionDataResponseDTO> responseDTOList) {
        this.responseDTOList = responseDTOList;
    }

}
