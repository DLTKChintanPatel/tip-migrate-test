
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
