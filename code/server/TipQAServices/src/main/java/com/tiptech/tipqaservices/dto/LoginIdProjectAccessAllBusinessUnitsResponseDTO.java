// LINT_TAG 66DF6D4813D4DF0359D61032D070D8F523AA99B17FD9365A9FB744C73EF19094
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProjectAccessBusinessUnitDTO;

import java.util.List;

public class LoginIdProjectAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    List<ProjectAccessBusinessUnitDTO> projectAccessBusinessUnitList;

    public List<ProjectAccessBusinessUnitDTO> getProjectAccessBusinessUnitList() {
        return projectAccessBusinessUnitList;
    }

    public void setProjectAccessBusinessUnitList(List<ProjectAccessBusinessUnitDTO> projectAccessBusinessUnitList) {
        this.projectAccessBusinessUnitList = projectAccessBusinessUnitList;
    }
}
