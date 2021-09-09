// LINT_TAG 64D88FAD062748A38A0CE72075EABA2D50EEA67A7DB3832A327D032BF0FE84B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.GInterfaceProfile;
import com.tiptech.tipqadatamodel.util.ConnectionStats;
import org.springframework.beans.BeanUtils;

import java.sql.Clob;
import java.sql.SQLException;
import java.util.Date;
import java.util.Objects;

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
    
    public InterfaceProfileToBuDTO(Object[] queryResult) throws SQLException {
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

        if (queryResult[10] instanceof Clob) {
            String str = "";
            Clob clobObject = (Clob) queryResult[10];
            if (clobObject != null) {
                str = clobObject.getSubString(1, (int) clobObject.length());
            }
            super.setErpPropertiesString(str);
        } else {
            super.setErpPropertiesString((String)queryResult[10]);
        }

        super.setTimeZoneId((String) queryResult[11]);
        super.setNotifiTemplt((String) queryResult[12]);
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
