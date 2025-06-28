// LINT_TAG 5298B81E64A38658EBECA025AE630A601715173B13334BEFF768AB3695F6F68E
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.List;

public class SrCustomDataSaveRequestDTO {
    private List<NcCustomElementDataDTO> customElementsData;
    private String loginId;
    private String vnumber;
    private String screenName;
    private String businessUnit;

    public List<NcCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<NcCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getVnumber() {
        return vnumber;
    }

    public void setVnumber(String vnumber) {
        this.vnumber = vnumber;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(this.getVnumber())
                && StringHelper.isNullorEmpty(this.getScreenName())
                && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Custom element save data request expects a value for the following : \nReceived the values :"
                    +"\nVNumber : " + this.getVnumber()
                    +"\nscreenName : " + this.getScreenName()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        }
        result = true;
        return result;
    }
}
