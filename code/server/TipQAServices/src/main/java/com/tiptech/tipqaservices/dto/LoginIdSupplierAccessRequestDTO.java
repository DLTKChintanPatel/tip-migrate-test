// LINT_TAG F46981AA5FFC237C0A5321709ABA822B5E83947AD14B61F352E92FCC38D877DD
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class LoginIdSupplierAccessRequestDTO extends BaseDTO {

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
