// LINT_TAG E8E1070021F83D5BCD391D1F9A4D10F6DF61CE049632C8B986B65A3933411897
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.AcItemMasterUIConfig;

public class UpdateItemMasterUiConfigRequestDTO extends BaseRequestDTO {
    private AcItemMasterUIConfig itemMasterUiConfig;

    public AcItemMasterUIConfig getItemMasterUiConfig() {
        return itemMasterUiConfig;
    }

    public void setItemMasterUiConfig(AcItemMasterUIConfig itemMasterUiConfig) {
        this.itemMasterUiConfig = itemMasterUiConfig;
    }
}
