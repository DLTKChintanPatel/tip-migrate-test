/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.util.EnumTypes.ASSET_TRANSACTION_TYPE;

/**
 *
 * @author mob
 */
public class AssetRequestDTO extends BaseRequestDTO {
    
    private ASSET_TRANSACTION_TYPE transactionType;
    private String toolNum;
    private String requestingEmployee;
    private String loginId;
    private String requestingPassword;
    private Boolean isFromHandHeld;

    public ASSET_TRANSACTION_TYPE getTransactionType() {
        return transactionType;
    }

    public void setTransactionType(ASSET_TRANSACTION_TYPE transactionType) {
        this.transactionType = transactionType;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getRequestingEmployee() {
        return requestingEmployee;
    }

    public void setRequestingEmployee(String requestingEmployee) {
        this.requestingEmployee = requestingEmployee;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getRequestingPassword() {
        return requestingPassword;
    }

    public void setRequestingPassword(String requestingPassword) {
        this.requestingPassword = requestingPassword;
    }

    public Boolean getIsFromHandHeld() {
        return isFromHandHeld;
    }

    public void setIsFromHandHeld(Boolean isFromHandHeld) {
        this.isFromHandHeld = isFromHandHeld;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result = super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {//|| this.getToolNum() == null) {
            String message = "Asset request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
                    //+ ":\nGet Tool Number : " + getToolNum();
            throw new IllegalArgumentException(message);            
        }
        result = true;

        return result;
    }
}
