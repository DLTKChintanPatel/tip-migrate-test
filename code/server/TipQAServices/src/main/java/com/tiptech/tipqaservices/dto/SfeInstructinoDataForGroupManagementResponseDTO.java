// LINT_TAG B92DD42704D84B53928A86CF4CD769DF1D995231C219B29904802A5A82BAB82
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
