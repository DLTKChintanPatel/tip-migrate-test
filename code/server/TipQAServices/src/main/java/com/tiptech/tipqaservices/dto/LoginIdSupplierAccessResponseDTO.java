// LINT_TAG CCCDF39861E2F70B73FB4DA0C0C871AE8E17896E63C9C52269D5F4AC9D3C36D8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessDTO;

import java.util.List;

public class LoginIdSupplierAccessResponseDTO extends BaseDTO {

    List<LoginIdSupplierAccessDTO> loginIdSupplierAccessList;

    public List<LoginIdSupplierAccessDTO> getLoginIdSupplierAccessList() {
        return loginIdSupplierAccessList;
    }

    public void setLoginIdSupplierAccessList(List<LoginIdSupplierAccessDTO> loginIdSupplierAccessList) {
        this.loginIdSupplierAccessList = loginIdSupplierAccessList;
    }

}
