/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class SaveLayoutRequestDTO {

    private String loginId;
    private String screenName;
    private String typeCode;
    private long typeRev;
    private String businessUnit;
    private String layoutObject;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getTypeCode() {
        return typeCode;
    }

    public void setTypeCode(String typeCode) {
        this.typeCode = typeCode;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLayoutObject() {
        return layoutObject;
    }

    public void setLayoutObject(String layoutObject) {
        this.layoutObject = layoutObject;
    }

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null || this.getScreenName() == null || this.getTypeCode() == null || this.getLayoutObject() == null || this.getTypeRev() == 0) {
            String message = "Save Layout request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nScreen Name : " + getScreenName()
                    + ":\nType Code : " + getTypeCode()
                    + ":\nType Rev : " + getTypeRev()
                    + ":\nLayout Object : " + getLayoutObject();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }

}
