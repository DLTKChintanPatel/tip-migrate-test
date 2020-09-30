// LINT_TAG 93D9F4C7F840A945C5AD02BEC572281DE7ACDC1DA56B46EBD4D2689211FF9C80
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ApqSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    private ApqSubscriptionInfoDTO apqSubscriptionRelation;
    private Boolean isNew;

    public ApqSubscriptionInfoDTO getApqSubscriptionRelation() {
        return apqSubscriptionRelation;
    }

    public void setApqSubscriptionRelation(ApqSubscriptionInfoDTO apqSubscriptionRelation) {
        this.apqSubscriptionRelation = apqSubscriptionRelation;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
