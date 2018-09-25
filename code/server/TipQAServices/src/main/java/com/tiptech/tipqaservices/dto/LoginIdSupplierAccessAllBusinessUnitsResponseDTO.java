// LINT_TAG 43C34851EA0C2025532402E44F0386FCBE43C359AF8510125713D5EFCD9F9009
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessBusinessUnitDTO;

import java.util.List;

public class LoginIdSupplierAccessAllBusinessUnitsResponseDTO extends BaseDTO {
    public List<LoginIdSupplierAccessBusinessUnitDTO> getLoginIdSupplierAccessBusinessUnitList() {
        return loginIdSupplierAccessBusinessUnitList;
    }

    public void setLoginIdSupplierAccessBusinessUnitList(List<LoginIdSupplierAccessBusinessUnitDTO> loginIdSupplierAccessBusinessUnitList) {
        this.loginIdSupplierAccessBusinessUnitList = loginIdSupplierAccessBusinessUnitList;
    }

    private List<LoginIdSupplierAccessBusinessUnitDTO> loginIdSupplierAccessBusinessUnitList;

}
