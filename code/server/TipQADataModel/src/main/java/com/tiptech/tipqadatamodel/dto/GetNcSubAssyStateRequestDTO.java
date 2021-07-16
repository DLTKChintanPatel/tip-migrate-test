// LINT_TAG 1AFE8E95E4C0917C9F2F33C82A3C2A62DE8D08056BD5E2D7168EC3BF02D31E9D
package com.tiptech.tipqadatamodel.dto;

public class GetNcSubAssyStateRequestDTO extends BaseRequestDTO {
    private String loginId;
    private String moduleId;
    private String screenName;
    private String configName;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
}
