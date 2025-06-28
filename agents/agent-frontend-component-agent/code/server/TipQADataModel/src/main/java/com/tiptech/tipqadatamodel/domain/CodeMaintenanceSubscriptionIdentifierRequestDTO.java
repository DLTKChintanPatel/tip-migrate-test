// LINT_TAG 3CD8FC009250592638757768958256D9A2D54189533E5812328E21549A8655E6
package com.tiptech.tipqadatamodel.domain;

public class CodeMaintenanceSubscriptionIdentifierRequestDTO {
    private String subscriptionIdent;
    private String subscriptionDesc;
    private String rStatus;
    private String businessUnit;
    private boolean includeChild;

    public CodeMaintenanceSubscriptionIdentifierRequestDTO() {
    }

    public String getSubscriptionIdent() {
        return subscriptionIdent;
    }

    public void setSubscriptionIdent(String subscriptionIdent) {
        this.subscriptionIdent = subscriptionIdent;
    }

    public String getSubscriptionDesc() {
        return subscriptionDesc;
    }

    public void setSubscriptionDesc(String subscriptionDesc) {
        this.subscriptionDesc = subscriptionDesc;
    }
    
    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isIncludeChild() {
        return includeChild;
    }

    public void setIncludeChild(boolean includeChild) {
        this.includeChild = includeChild;
    }
     
}
