/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GApprGroupsToLoginRel;
import com.tiptech.tipqadatamodel.util.EnumTypes;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class CaBaseDTO {
    public long casn;
    public String businessUnit;
    public String loginId;
    private Boolean isCreateApprovalGroup;
    private List<GApprGroupsToLoginRel> loginIdList;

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

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Boolean getIsCreateApprovalGroup() {
        return isCreateApprovalGroup;
    }

    public void setIsCreateApprovalGroup(Boolean isCreateApprovalGroup) {
        this.isCreateApprovalGroup = isCreateApprovalGroup;
    }

    public List<GApprGroupsToLoginRel> getLoginIdList() {
        return loginIdList;
    }

    public void setLoginIdList(List<GApprGroupsToLoginRel> loginIdList) {
        this.loginIdList = loginIdList;
    }

    // Issue 2407204: Optimistic Locking Version Control
    private Long version;

    public Long getVersion() {
        return version;
    }

    public void setVersion(Long version) {
        this.version = version;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "CA request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
