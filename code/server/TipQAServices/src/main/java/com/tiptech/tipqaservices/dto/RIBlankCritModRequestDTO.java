// LINT_TAG 813336A9F43CFAE2B255E31D337F862E97EA16428C691F1F0726814A075C2781
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.RequestDTO;

/**
 *
 * @author Paul
 */
public class RIBlankCritModRequestDTO extends RequestDTO {

    private long riResultPk;
    private String blankCritDesc;
    private String blankInstText;
    private boolean blankInstChanged;

    public RIBlankCritModRequestDTO() {
    }

    public long getRiResultPk() {
        return riResultPk;
    }

    public void setRiResultPk(long riResultPk) {
        this.riResultPk = riResultPk;
    }

    public String getBlankCritDesc() {
        return blankCritDesc;
    }

    public void setBlankCritDesc(String blankCritDesc) {
        this.blankCritDesc = blankCritDesc;
    }

    public String getBlankInstText() {
        return blankInstText;
    }

    public void setBlankInstText(String blankInstText) {
        this.blankInstText = blankInstText;
    }

    public boolean isBlankInstChanged() {
        return blankInstChanged;
    }

    public void setBlankInstChanged(boolean blankInstChanged) {
        this.blankInstChanged = blankInstChanged;
    }

    @Override
    protected StringBuffer validateMsg() {
        StringBuffer message = null;
        if(this.getRiResultPk() == 0) {
            message = addMessage(message, "\nRiResultPk : ");
            message.append(getRiResultPk());
        }
        return message;
    }
}
