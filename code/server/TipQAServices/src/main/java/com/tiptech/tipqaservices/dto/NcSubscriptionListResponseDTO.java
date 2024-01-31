// LINT_TAG AA0D0784595CBBD03B6AADD5746D32518B5CBDEDED3D7758B1293CF88DA36B34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.NcSubscriptionInfoDTO;
import java.util.List;

/**
 *
 * @author tab
 */
public class NcSubscriptionListResponseDTO extends BaseDTO {

    private List<NcSubscriptionInfoDTO> subscriptions;

    public List<NcSubscriptionInfoDTO> getSubscriptions() {
        return subscriptions;
    }

    public void setSubscriptions(List<NcSubscriptionInfoDTO> subscriptions) {
        this.subscriptions = subscriptions;
    }
    
    @Override
    public boolean validate() throws Exception {
        return true;
    }

}
