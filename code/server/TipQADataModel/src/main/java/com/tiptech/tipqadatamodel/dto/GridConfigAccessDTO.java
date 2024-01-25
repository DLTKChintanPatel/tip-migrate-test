/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;


public class GridConfigAccessDTO {
    
    String securityGroup;
    Boolean alllowMaintainPublicGrid;

    public String getSecurityGroup() {
        return securityGroup;
    }

    public void setSecurityGroup(String securityGroup) {
        this.securityGroup = securityGroup;
    }

    public Boolean getAlllowMaintainPublicGrid() {
        return alllowMaintainPublicGrid;
    }

    public void setAlllowMaintainPublicGrid(Boolean alllowMaintainPublicGrid) {
        this.alllowMaintainPublicGrid = alllowMaintainPublicGrid;
    }

}
