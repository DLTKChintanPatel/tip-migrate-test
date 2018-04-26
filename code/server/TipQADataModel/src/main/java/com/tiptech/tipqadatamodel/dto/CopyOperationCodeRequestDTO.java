/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class CopyOperationCodeRequestDTO {
    private String businessUnit;
    private String oldOperationCode;
    private String newOperationCode;
    private String newOperationCodeDesc;

    public String getOldOperationCode() {
        return oldOperationCode;
    }

    public void setOldOperationCode(String oldOperationCode) {
        this.oldOperationCode = oldOperationCode;
    }

    public String getNewOperationCode() {
        return newOperationCode;
    }

    public void setNewOperationCode(String newOperationCode) {
        this.newOperationCode = newOperationCode;
    }

    public String getNewOperationCodeDesc() {
        return newOperationCodeDesc;
    }

    public void setNewOperationCodeDesc(String newOperationCodeDesc) {
        this.newOperationCodeDesc = newOperationCodeDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
    
    
}
