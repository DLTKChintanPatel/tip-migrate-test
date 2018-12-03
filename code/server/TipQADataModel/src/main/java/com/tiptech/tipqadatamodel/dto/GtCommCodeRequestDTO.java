// LINT_TAG E367F214BDD9C63053630AAD5E454FFA5CEB635B42CB37C9D4A4004BBF744CE0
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
    
    // private long gtCommCodePk;
     private String commRefNum;
     private String commDesc;
     private String businessUnit;
     private String appliesToCalibration;
     private String appliesToPm;
     private String status;
     private boolean isNew;

   /* public long getGtCommCodePk() {
        return gtCommCodePk;
    }

    public void setGtCommCodePk(long gtCommCodePk) {
        this.gtCommCodePk = gtCommCodePk;
    }*/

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

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }
     
     
    
}
