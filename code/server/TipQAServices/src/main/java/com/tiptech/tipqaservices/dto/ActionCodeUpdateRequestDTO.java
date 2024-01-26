// LINT_TAG 49A787E59649F86BA770CF386626889CA2BBAE2092FA7C52E217BD114CBE6B84
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GActionCodes;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class ActionCodeUpdateRequestDTO extends BaseRequestDTO {
    private GActionCodes actionCode;
    private boolean isNew;

    public GActionCodes getActionCode() {
        return actionCode;
    }

    public void setActionCode(GActionCodes actionCode) {
        this.actionCode = actionCode;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
}
