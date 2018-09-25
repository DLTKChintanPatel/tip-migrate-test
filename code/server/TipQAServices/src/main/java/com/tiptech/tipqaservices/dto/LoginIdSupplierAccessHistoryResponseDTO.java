// LINT_TAG 40E565A851A753A59CCF79D3F89978890EE8AEB1DC64D26467D0E4116A88F7F2
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.LoginIdSupplierAccessHistoryDTO;

import java.util.List;

public class LoginIdSupplierAccessHistoryResponseDTO extends BaseDTO {

    private List<LoginIdSupplierAccessHistoryDTO> loginIdSupplierAccessHistoryList;

    public List<LoginIdSupplierAccessHistoryDTO> getLoginIdSupplierAccessHistoryList() {
        return loginIdSupplierAccessHistoryList;
    }

    public void setLoginIdSupplierAccessHistoryList(List<LoginIdSupplierAccessHistoryDTO> loginIdSupplierAccessHistoryList) {
        this.loginIdSupplierAccessHistoryList = loginIdSupplierAccessHistoryList;
    }
}
