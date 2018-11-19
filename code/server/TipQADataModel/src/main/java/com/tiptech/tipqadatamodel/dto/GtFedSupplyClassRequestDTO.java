// LINT_TAG 2F98F2ECD430129A466A86A8BA8D3AD2E1C02CE312BB7D0DD043B11D45078E2A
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
public class GtFedSupplyClassRequestDTO extends BaseRequestDTO{
    
     private String fedSupplyClass;
     private String fedSupplyClassDesc;
     private String businessUnit;
     private String RStatus;
     private boolean isNew;

    public String getFedSupplyClass() {
        return fedSupplyClass;
    }

    public void setFedSupplyClass(String fedSupplyClass) {
        this.fedSupplyClass = fedSupplyClass;
    }

    public String getFedSupplyClassDesc() {
        return fedSupplyClassDesc;
    }

    public void setFedSupplyClassDesc(String fedSupplyClassDesc) {
        this.fedSupplyClassDesc = fedSupplyClassDesc;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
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
