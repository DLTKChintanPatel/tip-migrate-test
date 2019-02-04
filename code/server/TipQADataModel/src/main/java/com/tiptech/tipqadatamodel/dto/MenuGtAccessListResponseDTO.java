// LINT_TAG 64D3F7A85D5E143D2D9DFAF277F68A4C0C166B548CCF77222FAD489FAF96A808
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class MenuGtAccessListResponseDTO extends BaseDTO {
    private List<MenuGtAccessDTO> menuGtAccessList;

    public List<MenuGtAccessDTO> getMenuGtAccessList() {
        return menuGtAccessList;
    }

    public void setMenuGtAccessList(List<MenuGtAccessDTO> menuGtAccessList) {
        this.menuGtAccessList = menuGtAccessList;
    }
}
