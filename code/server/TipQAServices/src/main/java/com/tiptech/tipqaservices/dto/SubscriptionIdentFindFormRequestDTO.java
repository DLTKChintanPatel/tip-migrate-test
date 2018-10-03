// LINT_TAG 7F6D4972FE71F4218810717998DEE1CDD534B7E7A96520A9F4BEC386C8443CAA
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
