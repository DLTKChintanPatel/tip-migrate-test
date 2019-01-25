// LINT_TAG E3C99056AA4C9D5FAC238BDAB25DED9F38987DC7E46E57BB45E48BD0EBB3CBB
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.Map;


public class MenuItemAccessMapRespDTO extends BaseDTO {
    
    private Map menuItemAccess;

    public Map getMenuItemAccess() {
        return menuItemAccess;
    }

    public void setMenuItemAccess(Map menuItemAccess) {
        this.menuItemAccess = menuItemAccess;
    }

}
