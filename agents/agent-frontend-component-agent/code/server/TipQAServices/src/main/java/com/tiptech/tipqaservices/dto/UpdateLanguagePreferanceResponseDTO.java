/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class UpdateLanguagePreferanceResponseDTO {
    private String isSuccess;
    private String messageUpdate;

    public UpdateLanguagePreferanceResponseDTO() {
        this.isSuccess = "False";
        this.messageUpdate = "Language is not updated";
    }

    
    
    public String getIsSuccess() {
        return isSuccess;
    }

    public void setIsSuccess(String isSuccess) {
        this.isSuccess = isSuccess;
    }

    public String getMessageUpdate() {
        return messageUpdate;
    }

    public void setMessageUpdate(String messageUpdate) {
        this.messageUpdate = messageUpdate;
    }
    
}
