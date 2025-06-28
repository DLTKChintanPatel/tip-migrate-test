// LINT_TAG 554DFF697F4B35E692903F099637C4C56252EBBF51D002D2443070000BE5EBD6
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.ApqSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class ApqSubscriptionListResponseDTO extends BaseDTO {

    private List<ApqSubscriptionInfoDTO> subscriptions;

    public List<ApqSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<ApqSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }
}
