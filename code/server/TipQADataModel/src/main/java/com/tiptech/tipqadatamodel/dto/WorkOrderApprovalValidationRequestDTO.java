// LINT_TAG EBFDF388828F637672835871D19E8C87E05C5B38F3667137ECA2F786E711A127
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class WorkOrderApprovalValidationRequestDTO extends BaseRequestDTO {
    private String project;
    private String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getProject() {
        return project;
    }

    public void setProject(String project) {
        this.project = project;
    }
    
    
}
