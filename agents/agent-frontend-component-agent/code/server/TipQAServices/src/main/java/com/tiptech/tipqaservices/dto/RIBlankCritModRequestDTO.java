// LINT_TAG 4AC07D98AFA73A9A75CE4FAD4A16E4DA48181B2BFA90594E06DA5C69C1B1EB55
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

    private String businessUnit;
    private long riResultPk;
    private String blankCritDesc;
    private String blankInstText;
    private boolean blankInstChanged;
    private long instAttachmentGrp;

    public RIBlankCritModRequestDTO() {
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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

    public long getInstAttachmentGrp() {
        return instAttachmentGrp;
    }

    public void setInstAttachmentGrp(long instAttachmentGrp) {
        this.instAttachmentGrp = instAttachmentGrp;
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
