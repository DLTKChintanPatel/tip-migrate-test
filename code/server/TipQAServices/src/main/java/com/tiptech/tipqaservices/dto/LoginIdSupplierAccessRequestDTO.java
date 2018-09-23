// LINT_TAG 652AFB10DD7726AAA359AAF45918AAB07263A5EC2A06D863468C30C3504AB50E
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
