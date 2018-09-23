// LINT_TAG B149BD99D5CAB423AE9E11F45BEB7B567E7C53F28281B02315C275943CAAAA18
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class LoginIdSupplierAccessRequestDTO extends BaseDTO {

    private String loginId;
    private String businessUnit;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
