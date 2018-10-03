// LINT_TAG 503EF418418C23866B0ACAA1DF0E66584C9247BC0B898089659729A55DA6F9FA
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
