// LINT_TAG B77427D0025B24E64AD2C978606DC1CF3AF23EBEB15E0E2CF67CAFB9630FEECC
package com.tiptech.tipqaservices.dto;


public class SubscriptionIdentFindFormRequestDTO {
     private String subscriptionIdent;
     private String subscriptionDesc;
     private String businessUnit;

    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }

    public void setSubscriptionDesc(String subscriptionDesc) {
        this.subscriptionDesc = subscriptionDesc;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public String getSubscriptionDesc() {
        return subscriptionDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }
}
