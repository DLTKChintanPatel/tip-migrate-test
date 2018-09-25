// LINT_TAG BD787527567FC77BD68473B3027E29B2354D2A6BD6C55E2C20F21A74E4EF874F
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
