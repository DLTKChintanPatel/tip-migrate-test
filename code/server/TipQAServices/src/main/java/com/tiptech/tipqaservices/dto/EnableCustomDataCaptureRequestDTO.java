// LINT_TAG C92C335C3E57D76253E89B1FB91A0DEA5FDE9C5F834DD7BF758EC253F0C00E3F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Map;


public class EnableCustomDataCaptureRequestDTO {
    
    private long moduleFk;
    private long moduleRev;
    private String moduleName;
    private String screenName;
    private boolean enableDataCapture;
    private String loginId;
    private Map<Long, String> uiElementsPks;
    private String businessUnit;

    public long getModuleFk() {
        return moduleFk;
    }

    public void setModuleFk(long moduleFk) {
        this.moduleFk = moduleFk;
    }

    public long getModuleRev() {
        return moduleRev;
    }

    public void setModuleRev(long moduleRev) {
        this.moduleRev = moduleRev;
    }

    public boolean isEnableDataCapture() {
        return enableDataCapture;
    }

    public void setEnableDataCapture(boolean enableDataCapture) {
        this.enableDataCapture = enableDataCapture;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public Map<Long, String> getUiElementsPks() {
        return uiElementsPks;
    }

    public void setUiElementsPks(Map<Long, String> uiElementsPks) {
        this.uiElementsPks = uiElementsPks;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleFk() == 0 || this.getModuleRev() == 0 || StringHelper.isNullorEmpty(this.getModuleName())) {
            String message = "Enable Custom Data Capture request expects a value for the following : \nReceived the values :\nmoduleFk : " + getModuleFk()
                    +"\nmoduleRev : "+getModuleRev()
                    +"\nmoduleName : "+getModuleName()
                    +"\nbusinessUnit : "+getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
