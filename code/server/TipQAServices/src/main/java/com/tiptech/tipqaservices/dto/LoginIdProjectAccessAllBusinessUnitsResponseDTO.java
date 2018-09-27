// LINT_TAG 808B4D55B248F2098DFEAE1AE2199639B032AE2B24F31A2A2CD9029A571F1C1F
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
