// LINT_TAG 1EE505275A46F034A68F26F81212CFF6894B78BF007B7733D5652F312BB7FCC0
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;

public class RskSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    private RskSubscriptionInfoDTO rskSubscriptionRelation;

    public RskSubscriptionInfoDTO getRskSubscriptionRelation() {
        return rskSubscriptionRelation;
    }

    public void setRskSubscriptionRelation(RskSubscriptionInfoDTO rskSubscriptionRelation) {
        this.rskSubscriptionRelation = rskSubscriptionRelation;
    }
}
