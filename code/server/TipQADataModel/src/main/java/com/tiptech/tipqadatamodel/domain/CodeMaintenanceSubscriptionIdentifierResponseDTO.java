// LINT_TAG 954B57675066CCAB85917AD288299F8E05AC32C7ABAD9CC347350DF343533EC3
package com.tiptech.tipqadatamodel.domain;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class CodeMaintenanceSubscriptionIdentifierResponseDTO extends BaseDTO{
    List<GSubscriptionIdent> subscriptionIdentifierList;

    public CodeMaintenanceSubscriptionIdentifierResponseDTO() {
    }

    public List<GSubscriptionIdent> getSubscriptionIdentifierList() {
        return subscriptionIdentifierList;
    }

    public void setSubscriptionIdentifierList(List<GSubscriptionIdent> subscriptionIdentifierList) {
        this.subscriptionIdentifierList = subscriptionIdentifierList;
    }
    
}
