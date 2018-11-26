// LINT_TAG C33AB2E86A15C67937E5143A62B62683E47CBF333497461B02F7D27BBC318DBD
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtCommCodeRequestDTO extends BaseRequestDTO{
    
     private long gtCommCodePk;
     private String commRefNum;
     private String commDesc;
     private String businessUnit;
     private String appliesToCalibration;
     private String appliesToPm;
     private String RStatus;
     private boolean isNew;

    public long getGtCommCodePk() {
        return gtCommCodePk;
    }

    public void setGtCommCodePk(long gtCommCodePk) {
        this.gtCommCodePk = gtCommCodePk;
    }

    public String getCommRefNum() {
        return commRefNum;
    }

    public void setCommRefNum(String commRefNum) {
        this.commRefNum = commRefNum;
    }

    public String getCommDesc() {
        return commDesc;
    }

    public void setCommDesc(String commDesc) {
        this.commDesc = commDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getAppliesToCalibration() {
        return appliesToCalibration;
    }

    public void setAppliesToCalibration(String appliesToCalibration) {
        this.appliesToCalibration = appliesToCalibration;
    }

    public String getAppliesToPm() {
        return appliesToPm;
    }

    public void setAppliesToPm(String appliesToPm) {
        this.appliesToPm = appliesToPm;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
     
     
    
}
