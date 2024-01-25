// LINT_TAG 73791B87EC98AE160277105C7A666C862075EADD2E1E9A2F6E4CE78EBE5B58A1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveIpNumCustDataCalcHistRequestDTO extends BaseRequestDTO {
    private IpNumCustDataCalcHistDTO ipNumCustDataCalc;

    public IpNumCustDataCalcHistDTO getIpNumCustDataCalc() {
        return ipNumCustDataCalc;
    }

    public void setIpNumCustDataCalc(IpNumCustDataCalcHistDTO ipNumCustDataCalc) {
        this.ipNumCustDataCalc = ipNumCustDataCalc;
    }
}
