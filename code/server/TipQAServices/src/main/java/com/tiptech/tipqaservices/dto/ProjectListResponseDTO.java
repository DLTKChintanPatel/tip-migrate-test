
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
