// LINT_TAG 68D668BFA4F1A56835AABA865D8860C451537710D037172F078C55FF56B3EC54
package com.tiptech.tipqaservices.dto;

public class SaveOrUpdateLoginIdSupplierAccessRequestDTO {
    private String loginId;
    private String supplier;
    private String isDefault;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }
}
