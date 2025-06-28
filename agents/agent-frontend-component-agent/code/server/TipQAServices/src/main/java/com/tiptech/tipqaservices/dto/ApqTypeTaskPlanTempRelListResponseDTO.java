// LINT_TAG D22FD530050C1D0D130DCC95A24CF6D57C61066DF7C9C11B72FC45A98902CB7E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqTypeTaskPlanTempRelDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqTypeTaskPlanTempRelListResponseDTO extends BaseDTO {
    List<ApqTypeTaskPlanTempRelDTO> apqTypeTaskPlanTempRelList;

    public List<ApqTypeTaskPlanTempRelDTO> getApqTypeTaskPlanTempRelList() {
        return apqTypeTaskPlanTempRelList;
    }

    public void setApqTypeTaskPlanTempRelList(List<ApqTypeTaskPlanTempRelDTO> apqTypeTaskPlanTempRelList) {
        this.apqTypeTaskPlanTempRelList = apqTypeTaskPlanTempRelList;
    }
}
