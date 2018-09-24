// LINT_TAG 47E894119BCD6A31261A9442FCFDED989176E2764AF235D45E02B3CB434B1F6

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
