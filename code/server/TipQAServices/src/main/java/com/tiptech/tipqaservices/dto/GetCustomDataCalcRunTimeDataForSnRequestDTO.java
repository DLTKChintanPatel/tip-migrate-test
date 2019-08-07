// LINT_TAG AC20B4665BF88448A06902F3ED8B0AE12AB1161F1799D252FEDBE0B9CF02C551
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;


public class GetCustomDataCalcRunTimeDataForSnRequestDTO extends BaseRequestDTO {
    private long snsn;
    private long gUiElementFk;
    private long opCodePk;

    public long getSnsn() {
        return snsn;
    }

    public void setSnsn(long snsn) {
        this.snsn = snsn;
    }

    public long getgUiElementFk() {
        return gUiElementFk;
    }

    public void setgUiElementFk(long gUiElementFk) {
        this.gUiElementFk = gUiElementFk;
    }

    public long getOpCodePk() {
        return opCodePk;
    }

    public void setOpCodePk(long opCodePk) {
        this.opCodePk = opCodePk;
    }
}
