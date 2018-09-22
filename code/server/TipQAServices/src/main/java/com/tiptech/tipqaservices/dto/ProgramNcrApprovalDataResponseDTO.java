// LINT_TAG 4125764C5DDB637B80AF1AFE5D40E935DBC55DFC05E8E65F81C51C7BFF779AD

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
