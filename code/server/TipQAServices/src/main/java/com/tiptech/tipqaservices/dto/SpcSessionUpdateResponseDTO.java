// LINT_TAG 19C281962480150F54C7819DE0F855DDC1874857AEB965B28F448D113690FFBF
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SpcSession;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class SpcSessionUpdateResponseDTO extends BaseDTO {
    private SpcSession spcSession;

    public SpcSession getSpcSession() {
        return spcSession;
    }

    public void setSpcSession(SpcSession spcSession) {
        this.spcSession = spcSession;
    }
}
