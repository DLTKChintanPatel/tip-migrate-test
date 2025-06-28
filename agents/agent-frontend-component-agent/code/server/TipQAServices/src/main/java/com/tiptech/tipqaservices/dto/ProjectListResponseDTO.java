// LINT_TAG 5A31D959D7AFBC2895090DA522622D24D2AC8ED909ED5BD2F69066C0D81A9973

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
