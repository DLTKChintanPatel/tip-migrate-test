// LINT_TAG BB759E6B4591C8DF4215E9724610481C4E90679D4DC131BA64D586E3DB431352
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
