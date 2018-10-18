// LINT_TAG 49E9FC1160F88745BB0E5CBA89803D9CBF787F6E39FB60ED4BF346E875B4BCE3

package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author Anand
 */
public class CustomerMasterDeleteContactRequestDTO {
    private long GCustomerSiteContactsPk;
    private String customerNumber;
    private long siteId;
    @JsonProperty("RStatus")
    private String RStatus;
    private String businessUnit;

    public long getGCustomerSiteContactsPk() {
        return GCustomerSiteContactsPk;
    }

    public void setGCustomerSiteContactsPk(long GCustomerSiteContactsPk) {
        this.GCustomerSiteContactsPk = GCustomerSiteContactsPk;
    }

    public String getCustomerNumber() {
        return customerNumber;
    }

    public void setCustomerNumber(String customerNumber) {
        this.customerNumber = customerNumber;
    }

    public long getSiteId() {
        return siteId;
    }

    public void setSiteId(long siteId) {
        this.siteId = siteId;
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
