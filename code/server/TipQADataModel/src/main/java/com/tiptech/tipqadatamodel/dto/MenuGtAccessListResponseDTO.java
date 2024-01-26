// LINT_TAG 20B016FD4A714EA7A2FB359CBB8811EAC392306D06EC76E87510C71050ACB01A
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
