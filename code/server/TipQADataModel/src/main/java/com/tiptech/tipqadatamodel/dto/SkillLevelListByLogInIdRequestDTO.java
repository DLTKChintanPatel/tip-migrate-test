// LINT_TAG 36AE7C8C7C0C3700154185602A19DC9F5AB1220900E704EE50005D158970034E
package com.tiptech.tipqadatamodel.dto;

public class SkillLevelListByLogInIdRequestDTO extends BaseRequestDTO{
    String loginId;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
