/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import java.util.List;

/**
 *
 * @author Paul
 */
public class SFEFindOperationRequestDTO {

    private String operationCode;
    private String operationDesc;
    private String launchExternalType;
    private String reworkStep;
    private String opControlInspection;
    private String opControlManufacturing;
    private String opControlOsp;
    private List<String> appliesTo;

    public SFEFindOperationRequestDTO () {
    }

    public String getOperationCode () {
        return operationCode;
    }

    public void setOperationCode ( String operationCode ) {
        this.operationCode = operationCode;
    }

    public String getOperationDesc () {
        return operationDesc;
    }

    public void setOperationDesc ( String operationDesc ) {
        this.operationDesc = operationDesc;
    }

    public String getLaunchExternalType () {
        return launchExternalType;
    }

    public void setLaunchExternalType ( String launchExternalType ) {
        this.launchExternalType = launchExternalType;
    }

    public String getReworkStep () {
        return reworkStep;
    }

    public void setReworkStep ( String reworkStep ) {
        this.reworkStep = reworkStep;
    }

    public String getOpControlInspection () {
        return opControlInspection;
    }

    public void setOpControlInspection ( String opControlInspection ) {
        this.opControlInspection = opControlInspection;
    }

    public String getOpControlManufacturing () {
        return opControlManufacturing;
    }

    public void setOpControlManufacturing ( String opControlManufacturing ) {
        this.opControlManufacturing = opControlManufacturing;
    }

    public String getOpControlOsp () {
        return opControlOsp;
    }

    public void setOpControlOsp ( String opControlOsp ) {
        this.opControlOsp = opControlOsp;
    }

    public List<String> getAppliesTo () {
        return appliesTo;
    }

    public void setAppliesTo ( List<String> appliesTo ) {
        this.appliesTo = appliesTo;
    }

}
