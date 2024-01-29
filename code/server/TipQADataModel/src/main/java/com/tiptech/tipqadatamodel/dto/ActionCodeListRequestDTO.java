// LINT_TAG E894C03686A837C07ED0256327A8C4538D2E98403B4AE9CE33D927ED30303E34
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.annotation.JsonProperty;

/**
 *
 * @author rs
 */
public class ActionCodeListRequestDTO extends BaseRequestDTO {

    private String actionCode;
    private String actionCodeDesc;
    private String isReplacementAction;
    @JsonProperty("RStatus")
    private String RStatus;

    public String getActionCode() {
        return actionCode;
    }

    public void setActionCode(String actionCode) {
        this.actionCode = actionCode;
    }

    public String getActionCodeDesc() {
        return actionCodeDesc;
    }

    public void setActionCodeDesc(String actionCodeDesc) {
        this.actionCodeDesc = actionCodeDesc;
    }

    public String getIsReplacementAction() {
        return isReplacementAction;
    }

    public void setIsReplacementAction(String isReplacementAction) {
        this.isReplacementAction = isReplacementAction;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }
}
