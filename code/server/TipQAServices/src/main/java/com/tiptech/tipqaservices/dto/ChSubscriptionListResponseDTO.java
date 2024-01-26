// LINT_TAG B36FCDD0CC26F51F187013E2122DA3C7B1B07BA1215686AB5A51AAD2A95E7CE4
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
