// LINT_TAG F9DB5477DC97628BE9C690337E635C6E181A96D48E0219268E0DA09C23A766DD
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
