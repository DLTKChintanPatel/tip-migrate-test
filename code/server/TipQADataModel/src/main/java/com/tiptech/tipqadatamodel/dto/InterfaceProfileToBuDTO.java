// LINT_TAG 7F2F6A2B1C85E4511734520D3EFDA8762F4BD3052888BEB49C5057C33F256AA2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import org.springframework.beans.BeanUtils;

/**
 *
 * @author mob
 */
public class InterfaceProfileToBuDTO extends GInterfaceProfile {
    private String businessUnit;

    public InterfaceProfileToBuDTO() {
        
    }
    
    public InterfaceProfileToBuDTO(GInterfaceProfile interfaceProfile, String businessUnit) {
        BeanUtils.copyProperties(interfaceProfile, this);
        this.businessUnit = businessUnit;
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
