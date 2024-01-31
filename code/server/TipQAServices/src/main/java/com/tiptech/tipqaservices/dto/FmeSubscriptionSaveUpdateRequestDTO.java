// LINT_TAG 4F4DE11346CDE2A4E9F0B037FDCF598854C2A3F2449331C789A7B08F0A8BEBA3
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class FmeSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    private FmeSubscriptionInfoDTO fmeSubscriptionRelation;
    private Boolean isNew;

    public FmeSubscriptionInfoDTO getFmeSubscriptionRelation() {
        return fmeSubscriptionRelation;
    }

    public void setFmeSubscriptionRelation(FmeSubscriptionInfoDTO fmeSubscriptionRelation) {
        this.fmeSubscriptionRelation = fmeSubscriptionRelation;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
