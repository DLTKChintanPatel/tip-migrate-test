// LINT_TAG F02916B40192B40644C79D6294A5D7B802A76696E3EF11FD9CBAB05CA99DC66
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SaveCodeMaintenanceSubscriptionIdentResponseDTO extends BaseDTO{
    private GSubscriptionIdent subscriptionIdentifierRecord;

    public SaveCodeMaintenanceSubscriptionIdentResponseDTO() {
    }

    public GSubscriptionIdent getSubscriptionIdentifierRecord() {
        return subscriptionIdentifierRecord;
    }

    public void setSubscriptionIdentifierRecord(GSubscriptionIdent subscriptionIdentifierRecord) {
        this.subscriptionIdentifierRecord = subscriptionIdentifierRecord;
    }
    
}
