// LINT_TAG F70E460542D82AC1CCDC5C778C5F378AF5552A933008538195DBA5CEC8440E3C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.ChSubscriptionInfoDTO;
import java.util.List;


public class ChSubscriptionListResponseDTO extends BaseDTO {
    
    private List<ChSubscriptionInfoDTO> subscriptions;

    public List<ChSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<ChSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }

}
