// LINT_TAG 7B1C0A08F506809739C2FB4F1AB2E397AB4CA7D75BF5B8AD3AC0407B850B2731
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetCustomDataCalcRunTimeDataResponseDTO extends BaseDTO {
    IpNumCustDataCalcHistDTO customData;

    public IpNumCustDataCalcHistDTO getCustomData() {
        return customData;
    }

    public void setCustomData(IpNumCustDataCalcHistDTO customData) {
        this.customData = customData;
    }
    
}
