// LINT_TAG 431F06151028B0CB750BC0204D78C1225A51AC44B8130047968328EE161F72F9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class FmeSubscriptionSaveUpdateResponseDTO extends BaseDTO {
    private FmeSubscriptionInfoDTO fmeSubscriptionRelation;

    public FmeSubscriptionInfoDTO getFmeSubscriptionRelation() {
        return fmeSubscriptionRelation;
    }

    public void setFmeSubscriptionRelation(FmeSubscriptionInfoDTO fmeSubscriptionRelation) {
        this.fmeSubscriptionRelation = fmeSubscriptionRelation;
    }
}
