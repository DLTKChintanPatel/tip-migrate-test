// LINT_TAG B0CB765885B2C5BC274C510BE842B89DCE7E4C26AAD30B9348A1A890FD772B35

package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Anand
 */
public class CustomerPartNumberRelDTO {
    private long GCustomerPartsPk;
    private String customerNumber;
    private String partNumber;
    private String businessUnit;
    private String partDesc;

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

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }
    
}
