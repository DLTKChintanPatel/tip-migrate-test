// LINT_TAG DD65DB97B9BE800D81BB44CD93A9130163447D759E4D30FF78F6206F09560F3C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class SfeInstructinoDataForGroupManagementResponseDTO extends BaseDTO {
    private List<SFEInstructionDataResponseDTO> responseDTOList;

    private CustomElementGetResponseDTO customElementsAssociatedToTheGroupOp;

    public List<SFEInstructionDataResponseDTO> getResponseDTOList() {
        return responseDTOList;
    }

    public void setResponseDTOList(List<SFEInstructionDataResponseDTO> responseDTOList) {
        this.responseDTOList = responseDTOList;
    }

    public CustomElementGetResponseDTO getCustomElementsAssociatedToTheGroupOp() {
        return customElementsAssociatedToTheGroupOp;
    }

    public void setCustomElementsAssociatedToTheGroupOp(CustomElementGetResponseDTO customElementsAssociatedToTheGroupOp) {
        this.customElementsAssociatedToTheGroupOp = customElementsAssociatedToTheGroupOp;
    }

}
