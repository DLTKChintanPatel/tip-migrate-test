// LINT_TAG 7295BD2A3496022F462AFA52EF0E0FB5DC6CF2DE9D35EFF7AD83FD5F876CE685

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CustomerMasterDeletePartNumberRelRequestDTO {
    private long GCustomerPartsPk;
    private String customerNumber;
    private String businessUnit;

    public long getGCustomerPartsPk() {
        return GCustomerPartsPk;
    }

    public void setGCustomerPartsPk(long GCustomerPartsPk) {
        this.GCustomerPartsPk = GCustomerPartsPk;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
