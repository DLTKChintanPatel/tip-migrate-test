// LINT_TAG CA9B3FAE8950647A516ED8B203DB442AE1785B8231B75A8905E2FE3CBAEA66D9
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetCustomDataCalcRunTimeDataForSnResponseDTO extends BaseDTO {
    private SnCustDataCalcHistDTO customData;

    public SnCustDataCalcHistDTO getCustomData() {
        return customData;
    }

    public void setCustomData(SnCustDataCalcHistDTO customData) {
        this.customData = customData;
    }
}
