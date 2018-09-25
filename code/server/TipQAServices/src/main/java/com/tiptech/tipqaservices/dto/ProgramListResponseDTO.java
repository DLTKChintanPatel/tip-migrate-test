// LINT_TAG 1D738496A2372F7BD51F3649889035AEB0A180B566554DB1F703A578229BAB7D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProgramDataDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProgramListResponseDTO extends BaseDTO{
    private List<NcGeneralProgramDataDTO> programList;

    public List<NcGeneralProgramDataDTO> getProgramList() {
        return programList;
    }

    public void setProgramList(List<NcGeneralProgramDataDTO> programList) {
        this.programList = programList;
    }
}
