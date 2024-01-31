// LINT_TAG 4A0B14748E70FA99F57D58481F504D3376543B9E1711261F69DEE0AB38592E4C
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.RskSubscriptionInfoDTO;

import java.util.List;

public class RskSubscriptionListResponseDTO extends BaseDTO {

    private List<RskSubscriptionInfoDTO> subscriptions;

    public List<RskSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<RskSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }
}
