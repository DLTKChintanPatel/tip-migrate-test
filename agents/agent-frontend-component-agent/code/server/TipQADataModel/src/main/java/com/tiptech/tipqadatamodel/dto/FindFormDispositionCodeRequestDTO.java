/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class FindFormDispositionCodeRequestDTO extends BaseRequestDTO{
     private String disCode;
     private String disLongDesc;
     private String mrpDisCode;
     private String forceFailChain;
     private String forcePopupComplete;
     private String promptForConfigUpdate;
     private String deviceHistoryCheck;
     private String useForRework;
     private String markNoNaAppr; 

    public String getMrpDisCode() {
        return mrpDisCode;
    }

    public void setMrpDisCode(String mrpDisCode) {
        this.mrpDisCode = mrpDisCode;
    }

    public String getDisCode() {
        return disCode;
    }

    public void setDisCode(String disCode) {
        this.disCode = disCode;
    }

    public String getDisLongDesc() {
        return disLongDesc;
    }

    public void setDisLongDesc(String disLongDesc) {
        this.disLongDesc = disLongDesc;
    }

    public String getForceFailChain() {
        return forceFailChain;
    }

    public void setForceFailChain(String forceFailChain) {
        this.forceFailChain = forceFailChain;
    }

    public String getForcePopupComplete() {
        return forcePopupComplete;
    }

    public void setForcePopupComplete(String forcePopupComplete) {
        this.forcePopupComplete = forcePopupComplete;
    }

    public String getPromptForConfigUpdate() {
        return promptForConfigUpdate;
    }

    public void setPromptForConfigUpdate(String promptForConfigUpdate) {
        this.promptForConfigUpdate = promptForConfigUpdate;
    }

    public String getDeviceHistoryCheck() {
        return deviceHistoryCheck;
    }

    public void setDeviceHistoryCheck(String deviceHistoryCheck) {
        this.deviceHistoryCheck = deviceHistoryCheck;
    }

    public String getUseForRework() {
        return useForRework;
    }

    public void setUseForRework(String useForRework) {
        this.useForRework = useForRework;
    }

    public String getMarkNoNaAppr() {
        return markNoNaAppr;
    }

    public void setMarkNoNaAppr(String markNoNaAppr) {
        this.markNoNaAppr = markNoNaAppr;
    }
    
}
