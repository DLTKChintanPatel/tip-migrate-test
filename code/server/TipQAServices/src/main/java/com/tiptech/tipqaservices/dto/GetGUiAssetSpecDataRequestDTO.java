// LINT_TAG DF916BDE20BFE79D81905CC7954E5337DC41AE41BC7B46261F1F13C3229D261D
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class GetGUiAssetSpecDataRequestDTO extends BaseRequestDTO {
    @JsonProperty("GUiCustomRecordsPk")
    private long GUiCustomRecordsPk;
    @JsonProperty("GUiElementsId")
    private long GUiElementsId;
    private String screenName;
    private String businessUnit;

    public long getGUiCustomRecordsPk() {
        return GUiCustomRecordsPk;
    }

    public void setGUiCustomRecordsPk(long GUiCustomRecordsPk) {
        this.GUiCustomRecordsPk = GUiCustomRecordsPk;
    }

    public long getGUiElementsId() {
        return GUiElementsId;
    }

    public void setGUiElementsId(long GUiElementsId) {
        this.GUiElementsId = GUiElementsId;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    @Override
    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
}
