// LINT_TAG 73629D0DC1EA93191516E18C1FCA5A3972749F374E56CC495298F77D327DDABB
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
