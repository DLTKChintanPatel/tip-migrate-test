// LINT_TAG F4E30C5722790F6A7BC771934F06F5B4C1FD21805E07B9745F08B5D079B5C260
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;

public class SaveOrUpdateLoginIdSupplierAccessResponseDTO extends BaseDTO {
    LoginIdSupplierAccessDTO loginIdSupplierAccess;

    public LoginIdSupplierAccessDTO getLoginIdSupplierAccess() {
        return loginIdSupplierAccess;
    }

    public void setLoginIdSupplierAccess(LoginIdSupplierAccessDTO loginIdSupplierAccess) {
        this.loginIdSupplierAccess = loginIdSupplierAccess;
    }
}
