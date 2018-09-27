// LINT_TAG A7B1F4B48DC364FAB4FD6402399EBCABA9AC349196809B091DE6F162F4A72984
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
