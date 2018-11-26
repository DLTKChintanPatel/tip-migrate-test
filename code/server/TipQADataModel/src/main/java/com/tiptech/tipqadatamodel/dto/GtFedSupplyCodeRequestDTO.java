// LINT_TAG 594AB72626CDC3332E5B19B8595F4BD9B11352B401921D5F44FEF7F80E716A11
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
     private String status;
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
