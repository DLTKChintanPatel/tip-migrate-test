// LINT_TAG 736E66AD416EB9096C4CD942B77C0BF90585D19AD0E6C2D7981CF68A224E4156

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
