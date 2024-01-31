// LINT_TAG B80D30FD5DDA4DB49E0CD5BA5BA946314A2A30CE4C0AECAEBE716D4D0AA8F73E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;

public class RskSubscriptionSaveUpdateRequestDTO extends BaseRequestDTO {
    private RskSubscriptionInfoDTO rskSubscriptionRelation;
    private Boolean isNew;

    public RskSubscriptionInfoDTO getRskSubscriptionRelation() {
        return rskSubscriptionRelation;
    }

    public void setRskSubscriptionRelation(RskSubscriptionInfoDTO rskSubscriptionRelation) {
        this.rskSubscriptionRelation = rskSubscriptionRelation;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
