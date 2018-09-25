// LINT_TAG 492C3B753550F752A32B401FA7D2957F0E151399210D4A70220552102980B4F3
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
