// LINT_TAG 9321A096B3749ACEB5243CDD61D2B91E1FD39ACF72C56BA1131CC732731180D7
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
