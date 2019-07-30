// LINT_TAG 9440B33B236B0D4751ACE34380D625A5E52B9B07C33FC180BF574B884BC54E95


package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveRiNumCustomDataCalcHistRequestDTO extends BaseRequestDTO{
    RiNumCustDataCalcHistDTO riNumCustDataCalcHist;

    public RiNumCustDataCalcHistDTO getRiNumCustDataCalcHist() {
        return riNumCustDataCalcHist;
    }

    public void setRiNumCustDataCalcHist(RiNumCustDataCalcHistDTO riNumCustDataCalcHist) {
        this.riNumCustDataCalcHist = riNumCustDataCalcHist;
    }
}
