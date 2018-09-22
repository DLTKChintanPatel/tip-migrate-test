// LINT_TAG D5AB34147161D6CECD9BADC6C86145782956F0CC752B635518BCEEFD0D9B359B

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
