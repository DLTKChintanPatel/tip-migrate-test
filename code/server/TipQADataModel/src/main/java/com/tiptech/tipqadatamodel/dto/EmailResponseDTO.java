// LINT_TAG 8FF5BDC195294A7CC81C3D9127DB31A76307C4ED2CEDB0853BCBE557141C552F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcIds;
import com.tiptech.tipqadatamodel.domain.TmPersonnel;


public class EmailResponseDTO extends BaseDTO{
    private AcIds lastSuccessfulSentId;
    private boolean sentSuccess;
    private boolean supervisorNotFound;
    //For TM
    private TmPersonnel lastSentSuccessfulPersonnelId;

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

    public TmPersonnel getLastSentSuccessfulPersonnelId() {
        return lastSentSuccessfulPersonnelId;
    }

    public void setLastSentSuccessfulPersonnelId(TmPersonnel lastSentSuccessfulPersonnelId) {
        this.lastSentSuccessfulPersonnelId = lastSentSuccessfulPersonnelId;
    }

}
