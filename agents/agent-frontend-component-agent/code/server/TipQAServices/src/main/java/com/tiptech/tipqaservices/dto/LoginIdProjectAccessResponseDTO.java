// LINT_TAG F4A60AF51C6F09AEEF1A50627FE1C572652AD9A6211BAE2818E6A7A132147612
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessLoginIdDTO;

import java.util.List;

public class LoginIdProjectAccessResponseDTO extends BaseDTO {
    private List<ProjectAccessLoginIdDTO> projectAccessLoginIdList;

    public List<ProjectAccessLoginIdDTO> getProjectAccessLoginIdList() {
        return projectAccessLoginIdList;
    }

    public void setProjectAccessLoginIdList(List<ProjectAccessLoginIdDTO> projectAccessLoginIdList) {
        this.projectAccessLoginIdList = projectAccessLoginIdList;
    }
}
