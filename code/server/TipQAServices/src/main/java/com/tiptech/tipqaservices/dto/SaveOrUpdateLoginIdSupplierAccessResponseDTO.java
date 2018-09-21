// LINT_TAG 2F3F028EA64EE6E35F1B3FC936276856D909970B310C5BF2C2707E0E752F018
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
