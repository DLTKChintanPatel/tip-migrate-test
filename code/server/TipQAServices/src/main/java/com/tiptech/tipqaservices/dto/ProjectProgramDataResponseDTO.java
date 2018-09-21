// LINT_TAG B432D73A4A402D8C57900A4E1388CEA11989E40745BBB3A38FFC8B5BD5817CBD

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
