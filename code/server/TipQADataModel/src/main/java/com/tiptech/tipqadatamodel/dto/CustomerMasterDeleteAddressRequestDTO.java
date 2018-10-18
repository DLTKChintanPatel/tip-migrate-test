// LINT_TAG 98F36FC7E986BA1306494B5358EE49F2FB4EBA76C43F410CB94AF1AE64A0213A

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CustomerMasterDeleteAddressRequestDTO {
    private long GCustomerSitesPk;
    private String customerNumber;
    private String RStatus;
    private String businessUnit;

    public long getGCustomerSitesPk() {
        return GCustomerSitesPk;
    }

    public void setGCustomerSitesPk(long GCustomerSitesPk) {
        this.GCustomerSitesPk = GCustomerSitesPk;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
