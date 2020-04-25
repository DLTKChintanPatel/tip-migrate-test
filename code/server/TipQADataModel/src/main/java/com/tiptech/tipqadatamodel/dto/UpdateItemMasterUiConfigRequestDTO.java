// LINT_TAG A3F78D2427B63E23B283E5A62B0FE01FBF7BFFBCB6467405A6628557EE4C8AB1
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;

public class UpdateItemMasterUiConfigRequestDTO extends BaseDTO {
    private AcItemMasterUiConfig itemMasterUiConfig;

    public AcItemMasterUiConfig getItemMasterUiConfig() {
        return itemMasterUiConfig;
    }

    public void setItemMasterUiConfig(AcItemMasterUiConfig itemMasterUiConfig) {
        this.itemMasterUiConfig = itemMasterUiConfig;
    }
}
