// LINT_TAG B089F372460E39BB0A07C49AB2209FD188539AF4ABE8C18D084B16E0244C8DE9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SupplierSiteCodesRequestDTO extends BaseDTO {

    private String supplier;
    private String businessUnit;
    private String masterBusinessUnit;
    private String useForReports;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getUseForReports() {
        return useForReports;
    }

    public void setUseForReports(String useForReports) {
        this.useForReports = useForReports;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSupplier() == null) {
            String message = "Supplier Site Codes request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier : " + getSupplier();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
