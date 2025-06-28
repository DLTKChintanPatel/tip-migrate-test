// LINT_TAG 8501AA2F78150D2B69BE37730C02AAC0D0C5A035EA706B05814E5D20EF7DAE5
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes;

/**
 *
 * @author Dhaivat
 */
public class NcBaseDTO extends BaseRequestDTO {
    private String loginId;
    private String businessUnit;
    private long ncsn;
    private String ncType;
    public String message;
    public EnumTypes.MESSAGE_TYPE messageType;
    private String modLinkFrom;
    private String disposition;
    private int ncLabelVersion;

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

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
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

    public String getNcType() {
        return ncType;
    }

    public void setNcType(String ncType) {
        this.ncType = ncType;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public int getNcLabelVersion() {
        return ncLabelVersion;
    }

    public void setNcLabelVersion(int ncLabelVersion) {
        this.ncLabelVersion = ncLabelVersion;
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

    @Override
    public String toString() {
        return "NcBaseDTO{" + "loginId=" + loginId + ", businessUnit=" + businessUnit + ", ncsn=" + ncsn + ", ncType=" + ncType + ", message=" + message + ", messageType=" + messageType + ", modLinkFrom=" + modLinkFrom + '}';
    }
    

}
