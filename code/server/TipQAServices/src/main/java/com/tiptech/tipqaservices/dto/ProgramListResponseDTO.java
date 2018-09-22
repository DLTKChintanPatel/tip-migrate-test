// LINT_TAG A44BD1056542B7A7007CC2652478DC03EE4853C7FB8C5BF4F51333BF7AA866D0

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
