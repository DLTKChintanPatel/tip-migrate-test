// LINT_TAG AE6697923CEB5E910D1E609E3CC09AF313F0059E8F5CB2D4CD6A1FD1CD61CC30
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
