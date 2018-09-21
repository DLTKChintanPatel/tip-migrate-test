// LINT_TAG 219859444979603D88E9840DC90CC614379C33A50844F09DD785721023A9DCBC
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
