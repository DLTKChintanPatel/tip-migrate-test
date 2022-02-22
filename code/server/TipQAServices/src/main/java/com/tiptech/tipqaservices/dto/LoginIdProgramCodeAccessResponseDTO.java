// LINT_TAG 5D70E3C03490BB8A1579ABCABB3302CD4C6ABDD1C0F48F8498B2801EC4009A4F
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
