// LINT_TAG AC8B5F9C1DE379BE810C49AF47B57CFF31A3C85AA32485840DCE82F80F8E9CA7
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
