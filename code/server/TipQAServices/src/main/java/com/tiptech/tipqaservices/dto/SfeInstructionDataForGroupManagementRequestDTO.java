// LINT_TAG 66DB8EBF6E438E3D552634DE53BD8A914E6DDA8F3A33C3FD471121C783AF1C35
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.SFEInstructionDataRequestDTO;

import java.util.List;

public class SfeInstructionDataForGroupManagementRequestDTO extends BaseRequestDTO {
    private List<SFEInstructionDataRequestDTO> requestDTOs;

    public List<SFEInstructionDataRequestDTO> getRequestDTOs() {
        return requestDTOs;
    }

    public void setRequestDTOs(List<SFEInstructionDataRequestDTO> requestDTOs) {
        this.requestDTOs = requestDTOs;
    }
}
