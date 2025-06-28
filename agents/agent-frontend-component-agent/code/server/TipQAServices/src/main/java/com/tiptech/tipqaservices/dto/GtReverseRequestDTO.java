/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author cbp
 */
public class GtReverseRequestDTO {
    private String gtRecordNewStatus;
    private long gtsn;
    private String toolNum;
    private String businessUnit;
    private String calType;

    public String getGtRecordNewStatus() {
        return gtRecordNewStatus;
    }

    public void setGtRecordNewStatus(String gtRecordNewStatus) {
        this.gtRecordNewStatus = gtRecordNewStatus;
    }

    public long getGtsn() {
        return gtsn;
    }

    public void setGtsn(long gtsn) {
        this.gtsn = gtsn;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getCalType() {
        return calType;
    }

    public void setCalType(String calType) {
        this.calType = calType;
    }
}
