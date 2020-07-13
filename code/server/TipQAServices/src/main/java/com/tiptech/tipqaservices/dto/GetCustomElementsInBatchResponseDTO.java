// LINT_TAG 41281AC60AE7DBDC0BDD41CF34B627D22CC19E1543F30B780797A6F158E8F9F6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class GetCustomElementsInBatchResponseDTO extends BaseDTO {
    private List<CustomElementGetResponseDTO> responseDTOList;

    public List<CustomElementGetResponseDTO> getResponseDTOList() {
        return responseDTOList;
    }

    public void setResponseDTOList(List<CustomElementGetResponseDTO> responseDTOList) {
        this.responseDTOList = responseDTOList;
    }
}
