/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Dhaivat
 */
public class CaBaseDTO {
    public long casn;
    public String businessUnit;
    public String loginid;
    String message;
    public EnumTypes.MESSAGE_TYPE messageType;

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }
    
    
    
    
}
