// LINT_TAG 46F2888E768C5588DD8EA99D3F66C8DA4C9220EAAB78E6E4422168E2A002D2F8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SaveCustomDataCalcRunTimeForSnResponseDTO extends BaseDTO{
    private SnCustDataCalcHistDTO snCustDataCalc;

    public SnCustDataCalcHistDTO getSnCustDataCalc() {
        return snCustDataCalc;
    }

    public void setSnCustDataCalc(SnCustDataCalcHistDTO snCustDataCalc) {
        this.snCustDataCalc = snCustDataCalc;
    }
}
