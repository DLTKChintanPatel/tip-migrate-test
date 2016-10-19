/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

/**
 *
 * @author Dhaivat
 */
public class MasterBUDTO {
    private String BusinessUnit;
    private String parentBu;
    private String businessUnitDesc;
    private String buIsMasterBu;
    private String defaultBU;
    private List<ChildBUDTO> ChildBU;

    
    
    public String getDefaultBU() {
        return defaultBU;
    }

    public void setDefaultBU() {
        this.defaultBU = "No";
    }

    public String getParentBu() {
        return parentBu;
    }

    public void setParentBu(String parentBu) {
        this.parentBu = parentBu;
    }

    public String getBusinessUnitDesc() {
        return businessUnitDesc;
    }

    public void setBusinessUnitDesc(String businessUnitDesc) {
        this.businessUnitDesc = businessUnitDesc;
    }

    public String getBuIsMasterBu() {
        return buIsMasterBu;
    }

    public void setBuIsMasterBu(String buIsMasterBu) {
        this.buIsMasterBu = buIsMasterBu;
    }

    public List<ChildBUDTO> getChildBU() {
        return ChildBU;
    }

    public void setChildBU(List<ChildBUDTO> ChildBU) {
        this.ChildBU = ChildBU;
    }
    
    public String getBusinessUnit() {
        return BusinessUnit;
    }

    public void setBusinessUnit(String BusinessUnit) {
        this.BusinessUnit = BusinessUnit;
    }

    public void updateObject(Object[] queryResponse) {
        
        this.BusinessUnit = (String)queryResponse[0];
        this.parentBu = (String)queryResponse[1];
        this.businessUnitDesc = (String)queryResponse[2];
        this.buIsMasterBu = (String)queryResponse[3];
        this.defaultBU = "No";
    }
    
}
