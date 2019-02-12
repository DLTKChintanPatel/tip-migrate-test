// LINT_TAG CD188DD2E361E9E99E41CE514ACFF649CAE91B93EF359AD906D577597E3F6BB6
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import java.util.Date;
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
    
    public InterfaceProfileToBuDTO(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        super.setProfileName((String)queryResult[1]);
        super.setInterfaceDbType((String)queryResult[2]);
        super.setMrpVersion((String)queryResult[3]);
        super.setInterfaceDbType((String)queryResult[4]);
        super.setDbDriver((String)queryResult[5]);
        super.setDbConnUrl((String)queryResult[6]);
        super.setSchemaName((String)queryResult[7]);
        super.setRevisedBy((String)queryResult[9]);
        super.setDateRevised((Date)queryResult[10]);
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

}
