// LINT_TAG 89E6EFCB7D344C1A650019E2317EEE199ECC4AE0F1D4042C0971E7CB3C41E0F3
package com.tiptech.tipqadatamodel.dto;

public class TmParametersRequestDTO {
    private String businessUnit;
    private String loginId;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }
}
