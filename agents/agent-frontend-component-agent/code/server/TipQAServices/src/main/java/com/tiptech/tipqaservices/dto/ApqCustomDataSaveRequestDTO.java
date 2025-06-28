// LINT_TAG B83B7B0E69F1A02DB48D2DB787062408FB264D1B8CF13639B4A062B6A962EDBC
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class ApqCustomDataSaveRequestDTO extends BaseRequestDTO {
    private List<CustomElementDataDTO> customElementsData;
    private String loginId;
    private long apqsn;
    private String screenName;
    private String businessUnit;

    public ApqCustomDataSaveRequestDTO() {
    }

    public List<CustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getApqsn() {
        return apqsn;
    }

    public void setApqsn(long apqsn) {
        this.apqsn = apqsn;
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
