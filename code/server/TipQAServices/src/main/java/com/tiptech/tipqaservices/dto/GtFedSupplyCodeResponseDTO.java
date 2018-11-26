// LINT_TAG 4C78F265D026AE4095F8C84A302A7633D7643561B0D2E17EB9EF0F77248DB8EE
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
     
     
    
}
