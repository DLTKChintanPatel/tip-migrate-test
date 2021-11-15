// LINT_TAG 1D4267F8F89680B713A4D2564A10C17DDCA9D6B562CD54C75F1AA3CE90BE7B0F
package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class GtMasterExt {
    private long gtMasterPk;
    private String businessUnit;
    private String useAssetStockLocRel;

    @JsonIgnore
    private GtMaster gtMaster;

    public GtMasterExt() {
        this.useAssetStockLocRel = "F";
    }

    public long getGtMasterPk() {
        return gtMasterPk;
    }

    public void setGtMasterPk(long gtMasterPk) {
        this.gtMasterPk = gtMasterPk;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getUseAssetStockLocRel() {
        return useAssetStockLocRel;
    }

    public void setUseAssetStockLocRel(String useAssetStockLocRel) {
        this.useAssetStockLocRel = useAssetStockLocRel;
    }

    public GtMaster getGtMaster() {
        return gtMaster;
    }

    public void setGtMaster(GtMaster gtMaster) {
        this.gtMaster = gtMaster;
    }
}
