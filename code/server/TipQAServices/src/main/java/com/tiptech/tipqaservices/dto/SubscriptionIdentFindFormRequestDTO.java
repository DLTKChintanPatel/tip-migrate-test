// LINT_TAG 8D60770DE6B831A6E3706A930EA27EBE7A4876D14068E5BFDFE1D87849D11768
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
