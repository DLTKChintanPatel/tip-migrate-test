// LINT_TAG AC919B589535FD0D8DC415ED66BDD017B859E7F73BE23173A2201D97979C6DA9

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
