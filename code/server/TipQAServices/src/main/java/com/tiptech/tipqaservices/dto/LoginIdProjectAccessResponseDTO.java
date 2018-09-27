// LINT_TAG FA9CC6D3CB37C77E1AF47F01378B3E1A98B86807359FB1F964D1D9F843B7DE09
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
