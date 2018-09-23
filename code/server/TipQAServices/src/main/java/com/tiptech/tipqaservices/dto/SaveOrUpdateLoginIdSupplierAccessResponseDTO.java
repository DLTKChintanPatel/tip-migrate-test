// LINT_TAG 8363F6497EDA12C677FD9B50D9716024DC8AA0D8797E726B81B13D0D83D6A72F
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
