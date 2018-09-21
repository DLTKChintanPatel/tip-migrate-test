// LINT_TAG A5EA4D0C7336F928E3CA8EF42245302EAEF128FB24BBE72E624AF0C43FF377D

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

/**
 *
 * @author Anand
 */
public class ProjectListRequestDTO extends BaseRequestDTO{
    private String project;

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }

}
