// LINT_TAG B7BA246274D27F7FDBA35AB9FAC4EC12D19350E030FD2B92F8178A53A00A59AC

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GdProjectToLoginListRequestDTO extends BaseRequestDTO{
    private String project;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }
}
