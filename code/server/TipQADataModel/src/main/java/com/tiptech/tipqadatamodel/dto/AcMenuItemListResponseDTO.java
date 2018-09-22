// LINT_TAG 134B983C85C013F339683F244923638ABD7102D7F8E5016B8E5F9ED39C8A67E1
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
