// LINT_TAG 261D70F992EF831C957F3407BAE21E6BC4D1AECD43C4CBB7CE4255FBFC18CF36
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.CmSubscriptionInfoDTO;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

import java.util.List;

public class CmSubscriptionListResponseDTO extends BaseDTO {

    private List<CmSubscriptionInfoDTO> subscriptions;

    public List<CmSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<CmSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }
}
