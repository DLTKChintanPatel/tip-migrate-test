// LINT_TAG A91ABF8CB3DBBDDAFE15420743BAE43A682418083BD370CF078079801B21E2CF
package com.tiptech.tipqadatamodel.domain;

public class SaveCodeMaintenanceSubscriptionIdentRequestDTO {
    private GSubscriptionIdent subscriptionIdentifierRecord;
    private boolean isNew;
    private boolean isReactivating;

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

    public boolean isReactivating() {
        return isReactivating;
    }

    public void setIsReactivating(boolean reactivating) {
        this.isReactivating = reactivating;
    }
}
