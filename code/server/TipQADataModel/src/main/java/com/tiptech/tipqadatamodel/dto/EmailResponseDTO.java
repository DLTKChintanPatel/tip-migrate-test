// LINT_TAG 5409279FF7905F41D4CDF65DB24CB8BE6F6C0C840B0E13E9F19C010931D85F20
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIds;


public class EmailResponseDTO extends BaseDTO{
    private AcIds lastSuccessfulSentId;
    private boolean sentSuccess;

    public AcIds getLastSuccessfulSentId() {
        return lastSuccessfulSentId;
    }

    public void setLastSuccessfulSentId(AcIds lastSuccessfulSentId) {
        this.lastSuccessfulSentId = lastSuccessfulSentId;
    }

    public boolean isSentSuccess() {
        return sentSuccess;
    }

    public void setSentSuccess(boolean sentSuccess) {
        this.sentSuccess = sentSuccess;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }
}
