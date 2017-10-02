
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author JC
 */
public class  VendorSurveyRequestDTO {    
    
    String businessUnit;
    String siteCode;
    String supplierNumber;

    VendorSurveyRequestDTO() {    
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSupplierNumber() {
        return supplierNumber;
    }

    public void getSupplierNumber(String supplierNumber) {
        this.supplierNumber = supplierNumber;
    }
    
    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }
}
