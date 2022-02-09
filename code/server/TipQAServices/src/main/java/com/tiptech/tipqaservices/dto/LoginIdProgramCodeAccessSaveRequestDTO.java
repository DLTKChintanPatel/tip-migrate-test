// LINT_TAG A32776D5AF4C7BF3FA1494B389E801B24C468F7179D1ED802942010D472F2F1E
package com.tiptech.tipqaservices.dto;

public class LoginIdProgramCodeAccessSaveRequestDTO {
    private String loginId;
    private String project;
    private String accessType;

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

    public String getAccessType() {
        return accessType;
    }

    public void setAccessType(String accessType) {
        this.accessType = accessType;
    }
}
