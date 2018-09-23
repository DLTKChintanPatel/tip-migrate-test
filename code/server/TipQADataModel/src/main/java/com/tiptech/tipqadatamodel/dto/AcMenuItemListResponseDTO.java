// LINT_TAG E3C59E623DDDA2E29BEBB0B06580251991ADEF3A08C01AC5CDA592599EBBDA6B
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class AcMenuItemListResponseDTO extends BaseDTO {

    private List<AcMenuItemDTO> menuItemAccessList;

    public List<AcMenuItemDTO> getMenuItemAccessList() {
        return menuItemAccessList;
    }

    public void setMenuItemAccessList(List<AcMenuItemDTO> menuItemAccessList) {
        this.menuItemAccessList = menuItemAccessList;
    }

}
