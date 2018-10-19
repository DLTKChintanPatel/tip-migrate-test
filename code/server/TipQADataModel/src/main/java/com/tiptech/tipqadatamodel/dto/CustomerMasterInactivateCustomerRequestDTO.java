// LINT_TAG BA23118C80EDB57635B32D0DAE7AC85601F54CDC16140AB80B49B130524A6BCC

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
