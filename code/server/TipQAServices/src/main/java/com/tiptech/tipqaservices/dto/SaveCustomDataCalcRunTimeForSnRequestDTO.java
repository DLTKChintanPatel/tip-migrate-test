// LINT_TAG C526B8EE3451C5D9CDE47735791234A73590E5848195F8E4F002BC671BCFC415
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveCustomDataCalcRunTimeForSnRequestDTO extends BaseRequestDTO{
    private SnCustDataCalcHistDTO snCustDataCalc;

    public SnCustDataCalcHistDTO getSnCustDataCalc() {
        return snCustDataCalc;
    }

    public void setSnCustDataCalc(SnCustDataCalcHistDTO snCustDataCalc) {
        this.snCustDataCalc = snCustDataCalc;
    }
}
