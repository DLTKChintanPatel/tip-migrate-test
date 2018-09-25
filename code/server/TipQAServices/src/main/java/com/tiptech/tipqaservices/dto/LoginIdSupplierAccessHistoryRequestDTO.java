// LINT_TAG 2FAC1DBCB9D434D842D6A74D042CC96D63631544303233E98C13BE9F7EF3F10B
package com.tiptech.tipqaservices.dto;

public class LoginIdSupplierAccessHistoryRequestDTO {
    private String loginId;
    private String businessUnit;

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
