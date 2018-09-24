// LINT_TAG 4A1656D34A616D9CD0FBEC8D98296FFE54B808A420A339EB8F71761E6A613560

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
