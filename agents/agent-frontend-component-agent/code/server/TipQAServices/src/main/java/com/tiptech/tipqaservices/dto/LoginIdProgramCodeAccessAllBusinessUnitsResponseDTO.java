// LINT_TAG AEE49C0687220895F24231695B8F97C7D6CB17F432CB3B94A9FB1D55419EFD31
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramCodeAccessBusinessUnitDTO;

import java.util.List;

public class LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    List<ProgramCodeAccessBusinessUnitDTO> programCodeAccessBusinessUnitList;

    public List<ProgramCodeAccessBusinessUnitDTO> getProgramCodeAccessBusinessUnitList() {
        return programCodeAccessBusinessUnitList;
    }

    public void setProgramCodeAccessBusinessUnitList(List<ProgramCodeAccessBusinessUnitDTO> programCodeAccessBusinessUnitList) {
        this.programCodeAccessBusinessUnitList = programCodeAccessBusinessUnitList;
    }
}
