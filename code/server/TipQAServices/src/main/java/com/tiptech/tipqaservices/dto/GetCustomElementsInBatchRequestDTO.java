// LINT_TAG D7F4A034E278BBB543C8528D2E1570EFC13A884A8822471A883F5E17C7A67C8D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class GetCustomElementsInBatchRequestDTO extends BaseRequestDTO {
    private List<CustomElementGetRequestDTO> requestDTOs;

    public List<CustomElementGetRequestDTO> getRequestDTOs() {
        return requestDTOs;
    }

    public void setRequestDTOs(List<CustomElementGetRequestDTO> requestDTOs) {
        this.requestDTOs = requestDTOs;
    }

}
