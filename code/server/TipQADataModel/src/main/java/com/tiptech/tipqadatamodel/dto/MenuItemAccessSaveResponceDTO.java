// LINT_TAG 6CE25E393297239DC9DAE078DEFF4FC2EE7F1434C00B228E10A70BC1CA472D90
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
