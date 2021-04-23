// LINT_TAG E1288A969A1B536AF5DC7FB986511E59CD865F1541ECB1AC1DB1DE3DF4627E22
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
public class LoadLayoutRequestDTO {

    private String loginId;
    private String screenName;
    private String typeCode;
    private long typeRev;
    private String businessUnit;

    public LoadLayoutRequestDTO() {
    }

    public LoadLayoutRequestDTO(String loginId, String screenName, String typeCode, long typeRev, String businessUnit) {
        this.loginId = loginId;
        this.screenName = screenName;
        this.typeCode = typeCode;
        this.typeRev = typeRev;
        this.businessUnit = businessUnit;
    }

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

    public long getTypeRev() {
        return typeRev;
    }

    public void setTypeRev(long typeRev) {
        this.typeRev = typeRev;
    }

    public boolean validate() throws Exception {
       //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        /*
        boolean result; 
       if (this.getBusinessUnit() == null || this.getScreenName() == null || this.getTypeCode() == null) {
            String message = "Load Layout request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit()
                    + ":\nScreen Name : " + getScreenName()
                    + ":\nType Code : " + getTypeCode();
            throw new IllegalArgumentException(message);
        }
        result = true;*/

        return true;
    }
}
