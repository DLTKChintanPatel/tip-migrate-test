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
public class CaProcessRequestDTO extends CaBaseDTO{
    private String nextState;
    private String currentState;
    private String caType;
    private String locateCode;
    private Boolean enableApprovalByLocateCode;

    public String getNextState() {
        return nextState;
    }

    public void setNextState(String nextState) {
        this.nextState = nextState;
    }

    public String getCurrentState() {
        return currentState;
    }

    public void setCurrentState(String currentState) {
        this.currentState = currentState;
    }

    public String getCaType() {
        return caType;
    }

    public void setCaType(String caType) {
        this.caType = caType;
    }

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public Boolean getEnableApprovalByLocateCode() {
        return enableApprovalByLocateCode;
    }

    public void setEnableApprovalByLocateCode(Boolean enableApprovalByLocateCode) {
        this.enableApprovalByLocateCode = enableApprovalByLocateCode;
    }
    

}
