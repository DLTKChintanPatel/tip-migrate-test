// LINT_TAG 5AC12CCA40B65848144A068CDC0491FDA5F8E5886308B29044407C0E84E64068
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
