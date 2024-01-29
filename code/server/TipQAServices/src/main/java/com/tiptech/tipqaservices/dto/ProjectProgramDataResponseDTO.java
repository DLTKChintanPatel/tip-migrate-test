// LINT_TAG B2D1D90624B63C9F8EA97537469BF29776A557209DEBCEF00A0924B5ACD8211A

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ProjectProgramRelDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProjectProgramDataResponseDTO extends BaseDTO{
    private List<ProjectProgramRelDTO> projectProgramData;

    public List<ProjectProgramRelDTO> getProjectProgramData() {
        return projectProgramData;
    }

    public void setProjectProgramData(List<ProjectProgramRelDTO> projectProgramData) {
        this.projectProgramData = projectProgramData;
    }

}
