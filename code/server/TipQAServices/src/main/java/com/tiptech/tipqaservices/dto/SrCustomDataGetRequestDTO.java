// LINT_TAG 3D840EECF9EC0CC811225EA819103AEEACE3CA804AA2E9647273B2A5B7628F9D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.List;

public class SrCustomDataGetRequestDTO {
    private List<Long> elementIdList;
    private String vnumber;
    private String siteCode;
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

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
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
