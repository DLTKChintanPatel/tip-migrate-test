// LINT_TAG FEC020D63C96D000B38DBE834C967F639DBBA1A86000EB3D41E2BD012C73B9CB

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
