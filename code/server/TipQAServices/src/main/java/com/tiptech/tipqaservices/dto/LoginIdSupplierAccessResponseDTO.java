// LINT_TAG F7357A2F27EC26CE74EC89D3CD1392293D7F495DABB678A5E3F95692F39EB5EF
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
