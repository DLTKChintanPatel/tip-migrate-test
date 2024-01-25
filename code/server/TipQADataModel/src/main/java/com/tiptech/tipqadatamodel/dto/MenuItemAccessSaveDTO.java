// LINT_TAG 3E738A21E041ED5645A1C257B490A7F5CAC29C19AC15E30B0D6B6BBF05DFE4E3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class MenuItemAccessSaveDTO {
    
    private String businessUnit;
    private long acModuleAccessPk;
    private long menuId;
    private String accessType;

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getAcModuleAccessPk() {
        return acModuleAccessPk;
    }

    public void setAcModuleAccessPk(long acModuleAccessPk) {
        this.acModuleAccessPk = acModuleAccessPk;
    }

    public long getMenuId() {
        return menuId;
    }

    public void setMenuId(long menuId) {
        this.menuId = menuId;
    }

    public String getAccessType() {
        return accessType;
    }

    public void setAccessType(String accessType) {
        this.accessType = accessType;
    }

    public MenuItemAccessSaveDTO() {
    }
    
}
