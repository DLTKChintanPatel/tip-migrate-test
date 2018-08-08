package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;


public class GetSplitterSettingsRequestDTO extends BaseDTO{
    private String loginId;
    private String moduleId;
    private String screenName;
    private String configName;
    private String businessUnit;

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public void setModuleId(String moduleId) {
        this.moduleId = moduleId;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }

    public void setConfigName(String configName) {
        this.configName = configName;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getLoginId() {
        return loginId;
    }

    public String getModuleId() {
        return moduleId;
    }

    public String getScreenName() {
        return screenName;
    }

    public String getConfigName() {
        return configName;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    @Override
    public boolean validate() throws Exception {
        boolean result;
        if (this.getLoginId() == null || this.getModuleId() == null || this.getScreenName() == null) {
            String message = "Grid Layout request expects a value for the following : \nReceived the values :\nLogin ID : " + getLoginId()
                    + ":\nModule ID : " + getModuleId()
                    + ":\nScreen Name : " + getScreenName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }

    @Override
    public String toString() {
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
}
