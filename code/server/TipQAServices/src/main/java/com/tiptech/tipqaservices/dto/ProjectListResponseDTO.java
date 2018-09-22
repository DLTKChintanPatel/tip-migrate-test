// LINT_TAG 195B19DFD5915E134A643FC7740EB6C7603385B444626E29E10D592A2F8EE4B5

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
