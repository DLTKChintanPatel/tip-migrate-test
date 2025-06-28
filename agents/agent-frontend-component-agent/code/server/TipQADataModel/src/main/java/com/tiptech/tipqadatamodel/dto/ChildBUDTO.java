/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author Dhaivat
 */
public class ChildBUDTO {
    private String childBU;
    private String parentBu;
    private String businessUnitDesc;
    private String buIsMasterBu;
    private String defaultBU;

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

    public String getChildBU() {
        return childBU;
    }

    public void setChildBU(String childBU) {
        this.childBU = childBU;
    }

    public void updateObject(Object[] sub_record) {
        this.childBU = (String)sub_record[0];
        this.parentBu = (String)sub_record[1];
        this.businessUnitDesc = (String)sub_record[2];
        this.buIsMasterBu = (String)sub_record[3];
        this.defaultBU = "No";
         //To change body of generated methods, choose Tools | Templates.
    }
    
}
