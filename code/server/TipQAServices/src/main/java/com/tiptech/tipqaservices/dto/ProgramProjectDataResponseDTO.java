// LINT_TAG BB81C1598543AADF429E9F95C0188AF1C3FEB0E7E952900E67929A982AD63C56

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
