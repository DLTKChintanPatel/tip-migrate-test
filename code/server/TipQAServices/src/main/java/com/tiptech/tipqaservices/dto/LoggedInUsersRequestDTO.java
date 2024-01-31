// LINT_TAG B8573D3F6B4B2DB68B6D89437EF4CAA0054C70E1528B51FD836877B8CBF559A9
package com.tiptech.tipqaservices.dto;

public class LoggedInUsersRequestDTO {
    private String loginId;
    private String businessUnit;
    private String api;
    private boolean showAllBu;

    public String getApi() {
        return api;
    }

    public void setApi(String api) {
        this.api = api;
    }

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

    public boolean isShowAllBu() {
        return showAllBu;
    }

    public void setShowAllBu(boolean showAllBu) {
        this.showAllBu = showAllBu;
    }
}
