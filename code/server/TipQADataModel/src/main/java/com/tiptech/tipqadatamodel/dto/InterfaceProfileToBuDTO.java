// LINT_TAG E8E1939180E0BE6B0B635180653082D8675E4780FB26B1680C2F7D0BD23628B7
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;


import java.util.Date;
import java.util.Objects;
import org.springframework.beans.BeanUtils;

/**
 *
 * @author mob
 */
public class InterfaceProfileToBuDTO extends GInterfaceProfile {
    private String businessUnit;

    public InterfaceProfileToBuDTO() {
        super();
    }
    
    public InterfaceProfileToBuDTO(GInterfaceProfile interfaceProfile, String businessUnit) {
        BeanUtils.copyProperties(interfaceProfile, this);
        this.businessUnit = businessUnit;
    }
    
    public InterfaceProfileToBuDTO(Object[] queryResult) {
        this.businessUnit = (String)queryResult[0];
        super.setProfileName((String)queryResult[1]);
        super.setMrpType((String)queryResult[2]);
        super.setMrpVersion((String)queryResult[3]);
        super.setInterfaceDbType((String)queryResult[4]);
        super.setDbConnUrl((String)queryResult[5]);
        super.setSchemaName((String)queryResult[6]);
        super.setSchemaPassword((String)queryResult[7]);
        super.setRevisedBy((String)queryResult[8]);
        super.setDateRevised((Date)queryResult[9]);
        super.setErpPropertiesString((String) queryResult[10]);
    }
    
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    @Override
    public int hashCode() {
        int hash = 7* (super.hashCode());
        hash = 47 * hash + Objects.hashCode(this.businessUnit);
        return hash;
    }

    @Override
    public boolean equals(Object obj) {
        if (this == obj) {
            return true;
        }
        if (obj == null) {
            return false;
        }
        if (getClass() != obj.getClass()) {
            return false;
        }
        final InterfaceProfileToBuDTO other = (InterfaceProfileToBuDTO) obj;
        if (!Objects.equals(this.businessUnit, other.businessUnit)) {
            return false;
        }
        return super.equals(obj);
    }

    @Override
    public String toString() {
        return (super.toString() + "InterfaceProfileToBuDTO{" +
                "businessUnit='" + businessUnit + '\'' +
                '}');
    }
}
