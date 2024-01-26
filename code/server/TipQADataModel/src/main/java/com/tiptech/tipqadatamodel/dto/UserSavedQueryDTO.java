/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

public class UserSavedQueryDTO {

    private String loginId;
    private String queryName;
    private String queryDetails;
    private boolean isDefault;

    public boolean isIsDefault() {
        return isDefault;
    }

    public void setIsDefault(boolean isDefault) {
        this.isDefault = isDefault;
    }

    public UserSavedQueryDTO() {
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getQueryName() {
        return queryName;
    }

    public void setQueryName(String queryName) {
        this.queryName = queryName;
    }

    public String getQueryDetails() {
        return queryDetails;
    }

    public void setQueryDetails(String queryDetails) {
        this.queryDetails = queryDetails;
    }

    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null || this.getQueryName() == null) {
            String message = "User Saved Query request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId()
                    + ":\nQuery Name : " + getQueryName();
            throw new IllegalArgumentException(message);
        }
        result = true;

        return result;
    }
}
