// LINT_TAG 190C295BD8BE7B9CD4A8AFD98774D62767F781B3C689786C2C531C63E53B9291
package com.tiptech.tipqaservices.dto;

public class SaveOrUpdateLoginIdSupplierAccessRequestDTO {
    private String loginId;
    private String acIdSupplierRelPk;
    private String supplier;
    private String supplierName;
    private String isDefault;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getAcIdSupplierRelPk() {
        return acIdSupplierRelPk;
    }

    public void setAcIdSupplierRelPk(String acIdSupplierRelPk) {
        this.acIdSupplierRelPk = acIdSupplierRelPk;
    }

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSupplierName() {
        return supplierName;
    }

    public void setSupplierName(String supplierName) {
        this.supplierName = supplierName;
    }

    public String getIsDefault() {
        return isDefault;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }
}
