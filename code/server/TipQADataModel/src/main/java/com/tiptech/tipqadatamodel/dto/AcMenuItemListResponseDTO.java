// LINT_TAG 5BC4F4CB0976D2FB8AD870F1E1504284CBBB27AAADD463499C4A5AD133C8776B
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
