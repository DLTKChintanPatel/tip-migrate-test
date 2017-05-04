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
public class UpdateCriteriaRequestDTO {
    
    private long amsn;
    private long criticSn;
    private String criticCode;
    private String passFailCode;
    private String operationStatus;
    private String businessUnit;

    public long getAmsn() {
        return amsn;
    }

    public void setAmsn(long amsn) {
        this.amsn = amsn;
    }

    public long getCriticSn() {
        return criticSn;
    }

    public void setCriticSn(long criticSn) {
        this.criticSn = criticSn;
    }

    public String getCriticCode() {
        return criticCode;
    }

    public void setCriticCode(String criticCode) {
        this.criticCode = criticCode;
    }

    public String getPassFailCode() {
        return passFailCode;
    }

    public void setPassFailCode(String passFailCode) {
        this.passFailCode = passFailCode;
    }

    public String getOperationStatus() {
        return operationStatus;
    }

    public void setOperationStatus(String operationStatus) {
        this.operationStatus = operationStatus;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
}
