// LINT_TAG EE73A5D9DAF31F52C01BC697562EAC381E23471B58C8238B7EA4D3D095DF4DE1
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.SnAssetCustomData;
import com.tiptech.tipqadatamodel.domain.SnCustomData;

import java.util.List;

public class StepCustomElementSaveDataDTO {
    private long stepSn;
    private List<SnCustomData> customElementData;
    private List<SnAssetCustomData> assetCustomData;


    public long getStepSn() {
        return stepSn;
    }

    public void setStepSn(long stepSn) {
        this.stepSn = stepSn;
    }

    public List<SnCustomData> getCustomElementData() {
        return customElementData;
    }

    public void setCustomElementData(List<SnCustomData> customElementData) {
        this.customElementData = customElementData;
    }

    public List<SnAssetCustomData> getAssetCustomData() {
        return assetCustomData;
    }

    public void setAssetCustomData(List<SnAssetCustomData> assetCustomData) {
        this.assetCustomData = assetCustomData;
    }

}
