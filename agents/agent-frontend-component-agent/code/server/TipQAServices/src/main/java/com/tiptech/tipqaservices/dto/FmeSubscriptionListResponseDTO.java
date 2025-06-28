// LINT_TAG 503162B294C1793B9095456CD8E59EB0A4238937CB4F48DD7335277804C787D8
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.FmeSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class FmeSubscriptionListResponseDTO extends BaseDTO {

    private List<FmeSubscriptionInfoDTO> subscriptions;

    public List<FmeSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<FmeSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }
}
