// LINT_TAG AF71DEDD850F44D6D35A239E0F5179D378D66BC901E2B150785AD1A0A22B1577
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class MenuItemAccessSaveResponceDTO extends BaseDTO {
    private List<MenuItemAccessSaveDTO> moduleAccessChanges;

    public MenuItemAccessSaveResponceDTO() {
    }

    public List<MenuItemAccessSaveDTO> getModuleAccessChanges() {
        return moduleAccessChanges;
    }

    public void setModuleAccessChanges(List<MenuItemAccessSaveDTO> moduleAccessChanges) {
        this.moduleAccessChanges = moduleAccessChanges;
    }
    
}
