// LINT_TAG 5768AC596D9841DCAAB68522EF564581D9FFE659E48CB26090CC75ED6F83D855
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
