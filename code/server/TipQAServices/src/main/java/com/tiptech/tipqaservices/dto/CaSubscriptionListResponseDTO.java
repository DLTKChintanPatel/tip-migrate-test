// LINT_TAG 4BD5CDDC6427E52833EA87ACF82E849F1AA2837C7789B907E7A4A0515E12BAC8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.CaSubscriptionInfoDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class CaSubscriptionListResponseDTO extends BaseDTO {

    private List<CaSubscriptionInfoDTO> subscriptions;

    public List<CaSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<CaSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }
    
    @Override
    public boolean validate() throws Exception {
        return true;
    }

}
