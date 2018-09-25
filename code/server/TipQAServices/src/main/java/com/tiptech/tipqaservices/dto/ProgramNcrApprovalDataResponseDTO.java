// LINT_TAG 99DDDA10A56B4930FF093560DA5F50DEF6CBB2EDFEE34FC5924E0C1C2A315F21

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProgramLoginRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProgramNcrApprovalDataResponseDTO extends BaseDTO{
    private List<ProgramLoginRelDTO> programNcrApprovalData;

    public List<ProgramLoginRelDTO> getProgramNcrApprovalData() {
        return programNcrApprovalData;
    }

    public void setProgramNcrApprovalData(List<ProgramLoginRelDTO> programNcrApprovalData) {
        this.programNcrApprovalData = programNcrApprovalData;
    }
    
}
