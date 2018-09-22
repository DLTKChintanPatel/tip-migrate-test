// LINT_TAG EC519D32D188FAEBAEBB516874A26982C2335E2A863944C7E1FD3E0BE55E5C97

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramProjectRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProgramProjectDataResponseDTO extends BaseDTO{
    private List<ProgramProjectRelDTO> programProjectData;

    public List<ProgramProjectRelDTO> getProgramProjectData() {
        return programProjectData;
    }

    public void setProgramProjectData(List<ProgramProjectRelDTO> programProjectData) {
        this.programProjectData = programProjectData;
    }
    
}
