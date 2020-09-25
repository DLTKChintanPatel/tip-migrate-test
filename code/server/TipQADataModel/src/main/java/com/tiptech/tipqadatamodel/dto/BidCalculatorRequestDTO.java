// LINT_TAG E000A310C804D59F49A23F2216530016509BF4C581A65F5CB2C429D2C249AD73
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class BidCalculatorRequestDTO {

    private String supplierId;
    private String partNumber;
    private String businessUnit;
    private String masterBusinessUnit;
    private boolean isActivateSupplierBySiteCode;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public String getSupplierId() {
        return supplierId;
    }

    public void setSupplierId(String supplierId) {
        this.supplierId = supplierId;
    }

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public boolean getIsActivateSupplierBySiteCode() {
        return isActivateSupplierBySiteCode;
    }

    public void setIsActivateSupplierBySiteCode(boolean activateSupplierBySiteCode) {
        isActivateSupplierBySiteCode = activateSupplierBySiteCode;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getSupplierId() == null) {
            String message = "Bid Calculator request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nSupplier ID : " + getSupplierId();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
