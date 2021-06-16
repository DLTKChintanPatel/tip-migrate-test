// LINT_TAG F2C249D3F3893BA59EE172163B04265457416AB1A3B200AF35777DAAB94CA7CB
package com.tiptech.tipqaservices.dto;

public class BaseSupplierChildHistoryRequestDTO extends BaseSupplierHistoryRequestDTO {
    private String siteCode;
    private boolean activateSupplierBySiteCode;
    private long supplierRevision;

    public long getSupplierRevision() {
        return supplierRevision;
    }

    public void setSupplierRevision(long supplierRevision) {
        this.supplierRevision = supplierRevision;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public boolean isActivateSupplierBySiteCode() {
        return activateSupplierBySiteCode;
    }

    public void setActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        this.activateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate();
        if (this.getSupplierRevision() == 0) {
            String message = "Request expects a value for the following : \nReceived the values :\nSupplier Revision : " + getSupplierRevision();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
