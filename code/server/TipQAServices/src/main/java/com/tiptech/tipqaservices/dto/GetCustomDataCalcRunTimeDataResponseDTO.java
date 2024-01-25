// LINT_TAG 658AEB507B1B2BE395165A79880561A15E3910C4F4AA38965246B9389A3CC126
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;


import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetCustomDataCalcRunTimeDataResponseDTO extends BaseDTO {
    IpNumCustDataCalcHistDTO customData;
    RiNumCustDataCalcHistDTO riCustomData;

    public IpNumCustDataCalcHistDTO getCustomData() {
        return customData;
    }

    public void setCustomData(IpNumCustDataCalcHistDTO customData) {
        this.customData = customData;
    }

    public RiNumCustDataCalcHistDTO getRiCustomData() {
        return riCustomData;
    }

    public void setRiCustomData(RiNumCustDataCalcHistDTO riCustomData) {
        this.riCustomData = riCustomData;
    }
}
