// LINT_TAG 6FEB096E72B3D414CAE9B9C4DE7725321E6524C2915A3FE6DD5B38B2B14A87C2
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
