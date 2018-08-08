// LINT_TAG 587DDB5228652D2AA549915A2C48A125DF20F06FB211878E89ED602F4C1CD428
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Map;

public class UpdateUiRecordsToElementsRelRequestDTO {
    
    private long moduleFk;
    private long moduleRev;
    private String moduleName;
    private String loginId;
    private boolean enableDataCapture;
    private Map<Long, String> uiElementsPks;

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

    public String getModuleName() {
        return moduleName;
    }

    public void setModuleName(String moduleName) {
        this.moduleName = moduleName;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public Map<Long, String> getUiElementsPks() {
        return uiElementsPks;
    }

    public void setUiElementsPks(Map<Long, String> uiElementsPks) {
        this.uiElementsPks = uiElementsPks;
    }

    public boolean isEnableDataCapture() {
        return enableDataCapture;
    }

    public void setEnableDataCapture(boolean enableDataCapture) {
        this.enableDataCapture = enableDataCapture;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getModuleFk() == 0 || this.getModuleRev() == 0 || StringHelper.isNullorEmpty(this.getModuleName())) {
            String message = "Custom Element delete request expects a value for the following : \nReceived the values :\n"
                    +"\nmoduleFk : " + getModuleFk()
                    +"\nmoduleRev : "+getModuleRev()
                    +"\nmoduleName : "+getModuleName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
