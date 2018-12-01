// LINT_TAG 4019032BA246A6C0F14CBE17C5D5F5C109DF81C37577E8C5A6B90BF06B3C0F05
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author SriHarsha
 */
public class GtCommCodeReponseDTO extends BaseDTO{
    
     private String commRefNum;
     private String commDesc;
     private String appliesToCalibration;
     private String appliesToPm;
     private String status;
     private String businessUnit;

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
     
     
    
}
