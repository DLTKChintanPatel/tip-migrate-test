// LINT_TAG 309923E8C59A8C186000499C2DD89D918B18455564F6F8A1C240685F2E1968CA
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
