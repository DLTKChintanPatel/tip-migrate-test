// LINT_TAG 64A9489CF06520F5D38473EBEC3A0083CE1B52D2A616AE442C86131F4BF8E27E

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
