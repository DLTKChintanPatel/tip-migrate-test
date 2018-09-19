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
