// LINT_TAG 552E2D2426F7F0DA69D6CA3B13BE5454C5DC0A47C5AA8314F327CC39A7E76377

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
