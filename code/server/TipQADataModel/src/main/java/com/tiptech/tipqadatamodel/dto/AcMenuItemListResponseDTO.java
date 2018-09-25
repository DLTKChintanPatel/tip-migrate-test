// LINT_TAG 4162FF717FE68881ACE2966A99B7548B0393BE9C93E38414DE79A28C93442B65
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
