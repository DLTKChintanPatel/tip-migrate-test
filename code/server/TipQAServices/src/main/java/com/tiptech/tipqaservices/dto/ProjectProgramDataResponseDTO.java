// LINT_TAG 1C2FC79BDE144F00D24D8F1FCDDC9859CA093D294ED459A747480E9884C6C593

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
