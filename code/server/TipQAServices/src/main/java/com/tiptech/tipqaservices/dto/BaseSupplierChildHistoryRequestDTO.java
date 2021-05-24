// LINT_TAG 400EB77B5C2744296DDE1E21F56F03B5B39F12208A4E320D095079E4BEE4E184
package com.tiptech.tipqaservices.dto;

public class BaseSupplierChildHistoryRequestDTO extends BaseSupplierHistoryRequestDTO {
    private String siteCode;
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
