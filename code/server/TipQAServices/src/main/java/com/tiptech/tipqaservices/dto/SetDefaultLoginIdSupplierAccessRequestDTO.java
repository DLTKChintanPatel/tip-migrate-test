// LINT_TAG AAAF83AACD041CFDB3CECF320986237AE658CCC50D8AD31DD2D4483347AD9C6D
package com.tiptech.tipqaservices.dto;

public class SetDefaultLoginIdSupplierAccessRequestDTO {
    private String loginId;
    private String businessUnit;
    private String acIdSupplierRelPk;

    public String getAcIdSupplierRelPk() {
        return acIdSupplierRelPk;
    }

    public void setAcIdSupplierRelPk(String acIdSupplierRelPk) {
        this.acIdSupplierRelPk = acIdSupplierRelPk;
    }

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
