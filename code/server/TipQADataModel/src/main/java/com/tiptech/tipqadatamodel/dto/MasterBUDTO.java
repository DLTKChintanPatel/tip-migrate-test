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
    private List<ChildBUDTO> ChildBU;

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
        
        this.BusinessUnit = (String)queryResponse[0];//To change body of generated methods, choose Tools | Templates.
    }
    
}
