// LINT_TAG 30FE72DF098BD855B10654390CE9A90313F09AB5B00CE04EB890BE34AB6F7464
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
