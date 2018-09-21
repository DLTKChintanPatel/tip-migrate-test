// LINT_TAG 782C6B6C9E18A2D659CA55F9B2B8C9E8E902875255CA8FF0D5806CBD4EBEB3E6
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
