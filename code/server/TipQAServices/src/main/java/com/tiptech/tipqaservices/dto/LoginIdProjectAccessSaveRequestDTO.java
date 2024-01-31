// LINT_TAG 361A4027CEA8EBB711932818B302BA6211FB256617FFB2B261FCDAB917BED483
package com.tiptech.tipqaservices.dto;

public class LoginIdProjectAccessSaveRequestDTO {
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
