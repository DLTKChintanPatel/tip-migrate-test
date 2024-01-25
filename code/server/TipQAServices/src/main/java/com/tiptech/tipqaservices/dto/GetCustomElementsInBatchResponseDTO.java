// LINT_TAG E3CB21E5AFC737E1AB07431272F3AF271C2953EAEFCCDE298A0182A0999273E4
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

    @Override
    public String toString() {
        return "GetCustomElementsInBatchResponseDTO{" +
                "responseDTOList=" + responseDTOList +
                '}';
    }
}
