// LINT_TAG 817BA3DFF52C52B5049B1C3D5F1592343DF54439AF6F23941EE8C1183A904C17
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class SaveIpNumCustomDataCalcHistRequestDTO extends BaseRequestDTO {
    private IpNumCustomDataCalcHistDTO ipNumCustomDataCalc;

    public IpNumCustomDataCalcHistDTO getIpNumCustomDataCalc() {
        return ipNumCustomDataCalc;
    }

    public void setIpNumCustomDataCalc(IpNumCustomDataCalcHistDTO ipNumCustomDataCalc) {
        this.ipNumCustomDataCalc = ipNumCustomDataCalc;
    }
}
