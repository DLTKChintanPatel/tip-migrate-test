// LINT_TAG 5AE6F81DE00C0E86F979AB943D1596CCAC84C8623BAC56821E17AA0509C4CFA3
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
public class GTaskBaseDTO {
    private String loginId;
    private String businessUnit;
    private Long sn;
    private String moduleType;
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

    public Long getSn() {
        return sn;
    }

    public void setSn(Long sn) {
        this.sn = sn;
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

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = " request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
       
        result = true;

        return result;
    }
}
