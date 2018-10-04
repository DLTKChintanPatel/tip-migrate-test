// LINT_TAG 7EE4E6BCD01CBD0A0510548B67CF75F062EA0BF9F385CDA35FC16AB8CF3A63EE
package com.tiptech.tipqadatamodel.domain;

public class SaveCodeMaintenanceSubscriptionIdentRequestDTO {
    private GSubscriptionIdent subscriptionIdentifierRecord;
    private boolean isNew;

    public SaveCodeMaintenanceSubscriptionIdentRequestDTO() {
    }

    public GSubscriptionIdent getSubscriptionIdentifierRecord() {
        return subscriptionIdentifierRecord;
    }

    public void setSubscriptionIdentifierRecord(GSubscriptionIdent subscriptionIdentifierRecord) {
        this.subscriptionIdentifierRecord = subscriptionIdentifierRecord;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
    
}
