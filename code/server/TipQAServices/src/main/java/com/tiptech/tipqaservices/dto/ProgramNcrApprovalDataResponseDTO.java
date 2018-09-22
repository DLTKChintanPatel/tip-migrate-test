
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
