// LINT_TAG F162F2433C7437BB024D7D62B0E1A13485716870626506A4EBA5490960A970C5
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.AcMenuItemDTO;
import com.tiptech.tipqadatamodel.dto.MenuItemAccessRequestDTO;

import java.util.List;

public class MenuAccessItemReportRequestDTO extends MenuItemAccessRequestDTO {
    private List<AcMenuItemDTO> menuItemAccessList;

    public List<AcMenuItemDTO> getMenuItemAccessList() {
        return menuItemAccessList;
    }

    public void setMenuItemAccessList(List<AcMenuItemDTO> menuItemAccessList) {
        this.menuItemAccessList = menuItemAccessList;
    }
}
