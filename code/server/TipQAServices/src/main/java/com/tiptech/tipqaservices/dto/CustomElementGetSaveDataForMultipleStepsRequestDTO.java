// LINT_TAG 3362BEF3F70120171E9BD2C664C90549FE1C7BBCC2494D0EB85F331BBD8E3024
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CustomElementGetSaveDataForMultipleStepsRequestDTO extends BaseRequestDTO {
    private List<CustomElementGetSaveDataRequestDTO> requestDtos;

    public List<CustomElementGetSaveDataRequestDTO> getRequestDtos() {
        return requestDtos;
    }

    public void setRequestDtos(List<CustomElementGetSaveDataRequestDTO> requestDtos) {
        this.requestDtos = requestDtos;
    }
}
