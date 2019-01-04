/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author CSD5597
 */
public class DmTypeHistoryRequestDTO {
    
    
    private String businessUnit;
    private boolean getDmTypeFromHist;
    private String dmType;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean isGetDmTypeFromHist() {
        return getDmTypeFromHist;
    }

    public void setGetDmTypeFromHist(boolean getDmTypeFromHist) {
        this.getDmTypeFromHist = getDmTypeFromHist;
    }

    public String getDmType() {
        return dmType;
    }

    public void setDmType(String dmType) {
        this.dmType = dmType;
    }
    
}
