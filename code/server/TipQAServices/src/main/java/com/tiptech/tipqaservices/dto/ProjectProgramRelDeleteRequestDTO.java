// LINT_TAG D5775489D8411BD961803A5BC3928E0AECDC4EB3384DDA046E2C1FF87051127D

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
