// LINT_TAG 6784C3B57816B9494E6C2D9BF191CBD1DDDEF3ADCBF241B98CB88EF4E33FE4CF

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
