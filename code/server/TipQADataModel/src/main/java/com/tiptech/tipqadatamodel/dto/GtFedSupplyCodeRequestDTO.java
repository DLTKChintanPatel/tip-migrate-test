// LINT_TAG A75DC455E33957656B9FD123866C1973058583F5F182E80F0A7E36F76571B381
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
public class GtFedSupplyCodeRequestDTO extends BaseRequestDTO{
 
    
     private String fedSupplyCode;
     private String fedSupplyCodeDesc;
     private String businessUnit;
     private String RStatus;
     private boolean isNew;

    public String getFedSupplyCode() {
        return fedSupplyCode;
    }

    public void setFedSupplyCode(String fedSupplyCode) {
        this.fedSupplyCode = fedSupplyCode;
    }

    public String getFedSupplyCodeDesc() {
        return fedSupplyCodeDesc;
    }

    public void setFedSupplyCodeDesc(String fedSupplyCodeDesc) {
        this.fedSupplyCodeDesc = fedSupplyCodeDesc;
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
