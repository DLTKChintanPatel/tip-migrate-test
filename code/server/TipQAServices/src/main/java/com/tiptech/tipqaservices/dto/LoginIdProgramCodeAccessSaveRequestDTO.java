// LINT_TAG 70527FF27463882AF664CD63EB46A5BB3CD2EE3965DE0B4A4A60128A03BC4FFA
package com.tiptech.tipqaservices.dto;

public class LoginIdProgramCodeAccessSaveRequestDTO {
    private String loginId;
    private String programCode;
    private String accessType;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getAccessType() {
        return accessType;
    }

    public void setAccessType(String accessType) {
        this.accessType = accessType;
    }
}
