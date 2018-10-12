// LINT_TAG E52182AEDDA39CCDB7ACFB3644C42A33867D7C2CFF008EF4DB0769E93C117AFE

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class CustomerSitesRequestDTO {
    private String customerNumber;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;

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
