// LINT_TAG D171B56D357945C99D53D1AA09E470AD41E472B7D984E80FFFDE2F6F766F4E25
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GActionCodes;
import java.util.List;

/**
 *
 * @author rs
 */
public class ActionCodeListResponseDTO extends BaseDTO{
    private List<GActionCodes> actionCodeList;

    public List<GActionCodes> getActionCodeList() {
        return actionCodeList;
    }

    public void setActionCodeList(List<GActionCodes> actionCodeList) {
        this.actionCodeList = actionCodeList;
    }
}
