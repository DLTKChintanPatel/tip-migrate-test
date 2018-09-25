// LINT_TAG 9F419A7F02D3BFCC0E40B1EFD9D4C1710D23737FD7DFBD26C13ED27D954FC6D0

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
