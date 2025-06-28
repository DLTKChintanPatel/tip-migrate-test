// LINT_TAG 255F0D55DAAB79FE9DD7D15EAB2A6E1527A7B29FC790357EAF15A81019D3F924
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessLoginIdDTO;

import java.util.List;

public class LoginIdProgramCodeAccessResponseDTO extends BaseDTO {
    private List<ProgramCodeAccessLoginIdDTO> programCodeAccessLoginIdList;

    public List<ProgramCodeAccessLoginIdDTO> getProgramCodeAccessLoginIdList() {
        return programCodeAccessLoginIdList;
    }

    public void setProgramCodeAccessLoginIdList(List<ProgramCodeAccessLoginIdDTO> programCodeAccessLoginIdList) {
        this.programCodeAccessLoginIdList = programCodeAccessLoginIdList;
    }
}
