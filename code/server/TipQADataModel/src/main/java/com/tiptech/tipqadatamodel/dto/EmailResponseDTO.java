// LINT_TAG 154368E2AED4A43CF76B8BC3BAAE09940E9FF55BFDC712B4F177F543C901BFA7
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
    private boolean supervisorNotFound;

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

    public boolean isSupervisorNotFound() {
        return supervisorNotFound;
    }

    public void setSupervisorNotFound(boolean supervisorNotFound) {
        this.supervisorNotFound = supervisorNotFound;
    }
}
