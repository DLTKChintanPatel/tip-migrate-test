// LINT_TAG 257D67F7D9CE00E42CD74573AC82A609A70A21846AB574DB62627405750859E

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class CustomerMasterInactivateCustomerRequestDTO {
    private long GCustomerPk;
    private String businessUnit;
    private String customerNumber;
    @JsonProperty("RStatus")
    private String RStatus;

    public long getGCustomerPk() {
        return GCustomerPk;
    }

    public void setGCustomerPk(long GCustomerPk) {
        this.GCustomerPk = GCustomerPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
}
