// LINT_TAG 9460519825EE78687186EF2EC2F644B6ED52571EC7E2516422B95A8506ECE2D0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetCustomDataCalcRunTimeDataResponseDTO extends BaseDTO {
    IpNumCustomDataCalcHistDTO customData;

    public IpNumCustomDataCalcHistDTO getCustomData() {
        return customData;
    }

    public void setCustomData(IpNumCustomDataCalcHistDTO customData) {
        this.customData = customData;
    }
    
}
