// LINT_TAG A8F19791049B68DCC119C3C01D3709A8880ED90253E00DD6D7745DDE04792470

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
