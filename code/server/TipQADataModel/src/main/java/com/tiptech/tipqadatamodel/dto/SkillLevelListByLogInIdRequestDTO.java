// LINT_TAG A6BF2AC76B34869D01007BEA386184563754703A0DF4818515F8D04F35D3A691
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
