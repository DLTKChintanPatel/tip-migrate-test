// LINT_TAG 1A040A94C1E13955B03121B1F19330E2D8D9AEA92134F113956869D47369AA46
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetCustomDataCalcRunTimeDataResponseDTO extends BaseDTO {
    IpCustomDataDTO customData;

    public IpCustomDataDTO getCustomData() {
        return customData;
    }

    public void setCustomData(IpCustomDataDTO customData) {
        this.customData = customData;
    }
    
}
