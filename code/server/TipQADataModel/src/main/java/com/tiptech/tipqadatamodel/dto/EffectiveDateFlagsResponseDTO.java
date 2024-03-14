/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author jmc
 */
public class EffectiveDateFlagsResponseDTO {
    private String effectiveToFlag;
    private String effectiveFromFlag;
    private String message;

    public EffectiveDateFlagsResponseDTO() {
    }

    public String getEffectiveToFlag() {
        return effectiveToFlag;
    }

    public void setEffectiveToFlag(String effectiveToFlag) {
        this.effectiveToFlag = effectiveToFlag;
    }

    public String getEffectiveFromFlag() {
        return effectiveFromFlag;
    }

    public void setEffectiveFromFlag(String effectiveFromFlag) {
        this.effectiveFromFlag = effectiveFromFlag;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    
    
}
