// LINT_TAG A19F0870E52D46FCCE98FE1369E4D3D7592F55BB3C386526F63FA74F9105483E
package com.tiptech.tipqaservices.dto;

public class LoggedInUsersRequestDTO {
    private String loginId;
    private String businessUnit;

    public LoggedInUsersRequestDTO() {
    }

    public LoggedInUsersRequestDTO(String loginId, String businessUnit) {
        this.loginId = loginId;
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
