// LINT_TAG DCD8464E4B8E1DE1633EC130D687EBFA11616783E71265BAC64F679B92D1DADB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GSubscriptionIdent;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;


public class SubscriptionIdentFindFormResponseDTO extends BaseDTO{
    private List<GSubscriptionIdent> subscriptionIdentList;

    public void setSubscriptionIdentList(List<GSubscriptionIdent> subscriptionIdentList) {
        this.subscriptionIdentList = subscriptionIdentList;
    }

    public List<GSubscriptionIdent> getSubscriptionIdentList() {
        return subscriptionIdentList;
    }
}
