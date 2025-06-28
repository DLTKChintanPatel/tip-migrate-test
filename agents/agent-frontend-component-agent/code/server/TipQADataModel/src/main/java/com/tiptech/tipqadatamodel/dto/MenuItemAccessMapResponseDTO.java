// LINT_TAG E17034139E8BE71B566A9A9E89ED459781EDC2B5573834FEA1758C285527F072
package com.tiptech.tipqadatamodel.dto;

import java.util.Map;

public class MenuItemAccessMapResponseDTO extends BaseDTO {
    private Map menuAccessMap;

    public Map getMenuAccessMap() {
        return menuAccessMap;
    }

    public void setMenuAccessMap(Map menuAccessMap) {
        this.menuAccessMap = menuAccessMap;
    }
}
