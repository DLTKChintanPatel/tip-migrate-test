/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Anand
 */
public class SiBaseDTO {
    private String loginId;
    private String businessUnit;
    private long risn;
    public String message;
    public EnumTypes.MESSAGE_TYPE messageType;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public EnumTypes.MESSAGE_TYPE getMessageType() {
        return messageType;
    }

    public void setMessageType(EnumTypes.MESSAGE_TYPE messageType) {
        this.messageType = messageType;
    }
    
    
}
