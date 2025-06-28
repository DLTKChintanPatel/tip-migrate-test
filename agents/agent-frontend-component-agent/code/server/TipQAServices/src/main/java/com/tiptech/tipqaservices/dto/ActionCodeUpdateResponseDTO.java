// LINT_TAG 5B2D8116602A08711E7116B88C891BAF8378FC450C4DBF1084A88A53A4450F79
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GActionCodes;
import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author rs
 */
public class ActionCodeUpdateResponseDTO extends BaseDTO {
    private GActionCodes actionCode;

    public GActionCodes getActionCode() {
        return actionCode;
    }

    public void setActionCode(GActionCodes actionCode) {
        this.actionCode = actionCode;
    }
}
