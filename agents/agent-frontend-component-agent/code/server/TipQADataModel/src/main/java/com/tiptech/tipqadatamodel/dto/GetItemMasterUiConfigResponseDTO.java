// LINT_TAG 63DDBC2E0C10BFB711098CB991380DF07711DD456744A0A91320C7F9BAEA4B23
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcItemMasterUiConfig;

public class GetItemMasterUiConfigResponseDTO extends BaseDTO {
    private AcItemMasterUiConfig itemMasterUiConfig;

    public AcItemMasterUiConfig getItemMasterUiConfig() {
        return itemMasterUiConfig;
    }

    public void setItemMasterUiConfig(AcItemMasterUiConfig itemMasterUiConfig) {
        this.itemMasterUiConfig = itemMasterUiConfig;
    }
}
