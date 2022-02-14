// LINT_TAG B2D1BCA846973D74E510DBC8E63EEB7E68F67D8B692F953C85A3397AD9FA1576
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
