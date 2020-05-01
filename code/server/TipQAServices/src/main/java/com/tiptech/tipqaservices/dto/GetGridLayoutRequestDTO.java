// LINT_TAG CC18E8A261D539604AC9B3AC6D7C9A66B46BAB0CB822014C024F666D88A485C6
//Matthew P Menze - Saturn Systems - 2015
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

public class GetGridLayoutRequestDTO extends BaseDTO{
    private String loginId;
    private String moduleId;
    private String screenName;
    private String configName;
    private String businessUnit;
    private String whereFrom;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getModuleId() {
        return moduleId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public String getConfigName() {
        return configName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
    }

    public String getWhereFrom() {
        return whereFrom;
    }

    public void setWhereFrom(String whereFrom) {
        this.whereFrom = whereFrom;
    }
    
    @Override
    public String toString(){
        StringBuilder strBu = new StringBuilder(100)
                .append("Class : ")
                .append(getClass().getCanonicalName())
                .append("/n loginId : ")
                .append(this.loginId)
                .append("/n moduleId : ")
                .append(this.moduleId)
                .append("/n screenName : ")
                .append(this.screenName)
                .append("/n configName : ")
                .append(this.configName);

            return strBu.toString(); 
    }
    
    @Override
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getLoginId() == null || this.getModuleId() == null || this.getScreenName() == null) {
            String message = "Grid Layout request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId()
                    + ":\nModule ID : " + getModuleId()
                    + ":\nScreen Name : " + getScreenName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
}
