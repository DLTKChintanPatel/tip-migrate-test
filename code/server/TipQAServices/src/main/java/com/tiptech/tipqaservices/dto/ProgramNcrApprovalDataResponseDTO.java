// LINT_TAG 63861A4E508FC622B63CFC3E00608B3B532858B6DABB696980D0B5A54E6F4F7D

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
