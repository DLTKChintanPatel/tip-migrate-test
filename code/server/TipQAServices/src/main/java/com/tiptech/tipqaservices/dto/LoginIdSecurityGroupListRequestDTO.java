// LINT_TAG 4038437AE08DFFEEDA6AD2A86E901547DCB80CFAE077BF6985FA4DB4D42A4C2B
package com.tiptech.tipqaservices.dto;

public class LoginIdSecurityGroupListRequestDTO {
    private String loginId;
    private String businessUnit;

    public LoginIdSecurityGroupListRequestDTO() {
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
