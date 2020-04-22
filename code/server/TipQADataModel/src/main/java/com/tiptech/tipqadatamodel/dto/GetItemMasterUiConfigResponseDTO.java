// LINT_TAG 39B603B01AC39A5B2E4729F6BB8867FFCE4759483E72BB317F621F8E1FF9618D
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcItemMasterUIConfig;

public class GetItemMasterUiConfigResponseDTO extends BaseDTO {
    private AcItemMasterUIConfig itemMasterUiConfig;

    public AcItemMasterUIConfig getItemMasterUiConfig() {
        return itemMasterUiConfig;
    }

    public void setItemMasterUiConfig(AcItemMasterUIConfig itemMasterUiConfig) {
        this.itemMasterUiConfig = itemMasterUiConfig;
    }
}
