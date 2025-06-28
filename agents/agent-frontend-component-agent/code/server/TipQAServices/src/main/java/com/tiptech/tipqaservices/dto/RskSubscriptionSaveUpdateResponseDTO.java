// LINT_TAG 9F725F22F90112AEAD501841BAD571A00BDA55C83F7A041E1E5F8BF9A2F03794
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
