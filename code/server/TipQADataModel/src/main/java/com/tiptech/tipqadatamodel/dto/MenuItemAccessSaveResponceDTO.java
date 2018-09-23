// LINT_TAG 60EA402D1C0F4DAAF2AFFBAE32DEA5059A5017A100792444E347CD55F3E10C97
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
