// LINT_TAG 9E95064A67BDFB7124C6613BEB97ABB646B4A4844940E971A4D1B4CA248C664A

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
