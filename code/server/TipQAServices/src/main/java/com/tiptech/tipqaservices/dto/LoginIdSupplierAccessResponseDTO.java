// LINT_TAG F188A3CB16DB2EC5CAABE91B79C1388A1A5B5DB9F611EBB5C65CE2847402E370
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
