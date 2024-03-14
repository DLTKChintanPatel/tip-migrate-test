// LINT_TAG E5C6541440CCFABDA0E081BD1DF45B5A2541C50F42A887CFFD4370CB83A30FCE

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProjectLoginRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProjectNcrApprovalDataResponseDTO extends BaseDTO{
    private List<ProjectLoginRelDTO> projectNcrApprovalData;

    public List<ProjectLoginRelDTO> getProjectNcrApprovalData() {
        return projectNcrApprovalData;
    }

    public void setProjectNcrApprovalData(List<ProjectLoginRelDTO> projectNcrApprovalData) {
        this.projectNcrApprovalData = projectNcrApprovalData;
    }
}
