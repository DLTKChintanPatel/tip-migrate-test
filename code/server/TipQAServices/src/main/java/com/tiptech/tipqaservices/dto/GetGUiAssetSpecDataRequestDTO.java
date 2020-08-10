// LINT_TAG 552990DD0C7669B390EDD753D4185CC52E0F13F3E9629A6C5EAA2943DCD9FDE8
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
