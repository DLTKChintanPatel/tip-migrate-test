// LINT_TAG 1D0C3257B2EABC45A46276A66704010F635C17B55A046AFF9FFFFEFA0821FC4E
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
