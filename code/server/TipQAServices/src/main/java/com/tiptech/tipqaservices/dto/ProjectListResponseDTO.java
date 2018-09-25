// LINT_TAG 36E87C074532362BB414E2358A735129E0C68DD063AA877D0172A65C0E7E8779

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcGeneralProjectDataDTO;
import java.util.List;

/**
 *
 * @author Anand
 */
public class ProjectListResponseDTO extends BaseDTO{
    private List<NcGeneralProjectDataDTO> projectList; 

    public List<NcGeneralProjectDataDTO> getProjectList() {
        return projectList;
    }

    public void setProjectList(List<NcGeneralProjectDataDTO> projectList) {
        this.projectList = projectList;
    }
    
}
