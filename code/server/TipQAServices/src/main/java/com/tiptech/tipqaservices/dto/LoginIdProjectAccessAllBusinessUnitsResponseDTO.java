// LINT_TAG 3EAE55FFFEB481286042006F0A43407D4D11976007A3A8742816DD0ADF52C7D3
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
