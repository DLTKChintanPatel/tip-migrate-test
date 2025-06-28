// LINT_TAG 80B6BA738ECC851503291D269C0E5E36963EA8BAC6F467986E5AB589A62F9BD9
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class FmeCustomDataSaveRequestDTO extends BaseRequestDTO {
    private List<CustomElementDataDTO> customElementsData;
    private String loginId;
    private long fmesn;
    private String screenName;
    private String businessUnit;

    public FmeCustomDataSaveRequestDTO() {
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

    public long getFmesn() {
        return fmesn;
    }

    public void setFmesn(long fmesn) {
        this.fmesn = fmesn;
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
