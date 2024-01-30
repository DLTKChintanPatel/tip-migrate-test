// LINT_TAG 9716F9603B4A4BAF96A94789F5CABE52E1B8B07C812A118649F25420D7630FEF
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.List;

public class SrCustomDataGetRequestDTO {
    private List<Long> elementIdList;
    private String vnumber;
    private String screenName;
    private String businessUnit;

    public List<Long> getElementIdList() {
        return elementIdList;
    }

    public void setElementIdList(List<Long> elementIdList) {
        this.elementIdList = elementIdList;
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
            String message = "Sr custom element get saved data request expects a value for the following : \nReceived the values :"
                    +"\nvnumber : " + this.getVnumber()
                    +"\nbusinessUnit : " + this.getBusinessUnit()
                    +"\nscreenName : " + this.getScreenName();
            throw new IllegalArgumentException(message);
        }
        result = true;
        return result;
    }
}
