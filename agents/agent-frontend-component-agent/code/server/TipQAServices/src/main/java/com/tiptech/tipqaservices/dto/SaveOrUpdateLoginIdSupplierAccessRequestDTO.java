// LINT_TAG 1521B7832B6ACC56724A6539551F7EC5E4066E5F2474D596A0F544DCA50A9170
package com.tiptech.tipqaservices.dto;

public class SaveOrUpdateLoginIdSupplierAccessRequestDTO {
    private String loginId;
    private String supplier;
    private String siteCode;
    private String isDefault;

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public void setIsDefault(String isDefault) {
        this.isDefault = isDefault;
    }

    public String getLoginId() {
        return loginId;
    }

    public String getSupplier() {
        return supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public String getIsDefault() {
        return isDefault;
    }
}
