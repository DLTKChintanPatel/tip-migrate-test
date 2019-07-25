// LINT_TAG C56BB69D9EE0EF4CA85A72819297B2881CEB079A2FE589E5D37F55350F669D83
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SaveIpNumCustomDataCalcHistResponseDTO extends BaseDTO{
    private IpNumCustomDataCalcHistDTO ipNumCustomDataCalcHist;

    public IpNumCustomDataCalcHistDTO getIpNumCustomDataCalcHist() {
        return ipNumCustomDataCalcHist;
    }

    public void setIpNumCustomDataCalcHist(IpNumCustomDataCalcHistDTO ipNumCustomDataCalcHist) {
        this.ipNumCustomDataCalcHist = ipNumCustomDataCalcHist;
    }
}
