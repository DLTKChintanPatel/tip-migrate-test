// LINT_TAG F27CA8991146B4E1846D25D367F87BA76D3BDE01F7237EDED47323390528162F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetCustomDataCalcRunTimeDataRequestDTO extends BaseRequestDTO {
    private long ipNumResultPk;

    public void setIpNumResultPk(long ipNumResultPk) {
        this.ipNumResultPk = ipNumResultPk;
    }

    public long getIpNumResultPk() {
        return ipNumResultPk;
    }
}
