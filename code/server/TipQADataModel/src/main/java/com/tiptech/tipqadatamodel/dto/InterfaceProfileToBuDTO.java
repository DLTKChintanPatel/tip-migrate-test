// LINT_TAG 906FE520D7F934ADD22B3DDE6159094C5125B81F59CD7D88E6B80673EF7CEE33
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
    private String BusinessUnit;

    public InterfaceProfileToBuDTO() {
        
    }
    
    public InterfaceProfileToBuDTO(GInterfaceProfile interfaceProfile, String BusinessUnit) {
        BeanUtils.copyProperties(interfaceProfile, this);
        this.BusinessUnit = BusinessUnit;
    }
    
    
    public String getBusinessUnit() {
        return BusinessUnit;
    }

    public void setBusinessUnit(String BusinessUnit) {
        this.BusinessUnit = BusinessUnit;
    }

}
