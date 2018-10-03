// LINT_TAG 51E173D0786B63195D6EE8976A60E75960E1B8735FA752F482E240B92178E36B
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
