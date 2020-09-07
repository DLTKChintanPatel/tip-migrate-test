// LINT_TAG 6CE24DF3175CEEAB47909D946EDBF1BAF39C3FE6DD73D48D5BA09C4474922731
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
