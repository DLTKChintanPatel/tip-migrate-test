// LINT_TAG 7E0BFD6518BE464C1B091E37B73CA97470E727AD9BBC6E4D853628BB9196A89F

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProjectProgramRelDeleteRequestDTO extends BaseRequestDTO{
    private long GProjectProgramRelPk;
    private String project;

    public long getGProjectProgramRelPk() {
        return GProjectProgramRelPk;
    }

    public void setGProjectProgramRelPk(long GProjectProgramRelPk) {
        this.GProjectProgramRelPk = GProjectProgramRelPk;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

}
