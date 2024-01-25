// LINT_TAG ED4453E7903038422708AAD22B015DB629BF94207E4A9B4A225081610BFBC9B0
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class SaveIpNumCustDataCalcHistResponseDTO extends BaseDTO{
    private IpNumCustDataCalcHistDTO ipNumCustDataCalcHist;

    public IpNumCustDataCalcHistDTO getIpNumCustDataCalcHist() {
        return ipNumCustDataCalcHist;
    }

    public void setIpNumCustDataCalcHist(IpNumCustDataCalcHistDTO ipNumCustDataCalcHist) {
        this.ipNumCustDataCalcHist = ipNumCustDataCalcHist;
    }
}
