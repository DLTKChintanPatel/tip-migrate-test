// LINT_TAG E9D2067EAE5414C4923A44513BD1A83573EB5E46E68F5826474B3F9C97402554
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class VendorContactInfoRequestDTO extends BaseRequestDTO {
    private String supplier;
    private String siteCode;
    private String contactType;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getContactType() {
        return contactType;
    }

    public void setContactType(String contactType) {
        this.contactType = contactType;
    }
}
