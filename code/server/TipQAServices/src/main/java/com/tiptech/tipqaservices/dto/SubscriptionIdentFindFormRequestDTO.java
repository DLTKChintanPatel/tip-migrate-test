// LINT_TAG A3A782717C0DA5ECEA2C091ADD8E19E68D72D4D113D8512D7BCE6673392B47CB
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
