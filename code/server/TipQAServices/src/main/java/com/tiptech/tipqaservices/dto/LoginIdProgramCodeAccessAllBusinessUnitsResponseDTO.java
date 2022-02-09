// LINT_TAG 13020DB572F5FD0675260DDBA51756575402DE98618816EBDA795D422425051C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessBusinessUnitDTO;

import java.util.List;

public class LoginIdProgramCodeAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    List<ProjectAccessBusinessUnitDTO> projectAccessBusinessUnitList;

    public List<ProjectAccessBusinessUnitDTO> getProjectAccessBusinessUnitList() {
        return projectAccessBusinessUnitList;
    }

    public void setProjectAccessBusinessUnitList(List<ProjectAccessBusinessUnitDTO> projectAccessBusinessUnitList) {
        this.projectAccessBusinessUnitList = projectAccessBusinessUnitList;
    }
}
