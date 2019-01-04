// LINT_TAG FBEC7BAA787CB07F34D4282010C6440E12B6EB97E2A7146CCEE62905D5574124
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
public class GtFedSupplyCodeResponseDTO extends BaseDTO{
    
     private String fedSupplyCode;
     private String fedSupplyCodeDesc;
     private String businessUnit;
     private String status;
     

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
     
     
    
}
