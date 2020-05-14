// LINT_TAG D5FADFAD9C650DBDB099D39383E60727377C4EA1DA2119D8F0EE97193BF80DDA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.Iterator;
import java.util.Map;


public class EnableCustomDataCaptureRequestDTO {
    
    private long moduleFk;
    private long moduleRev;
    private String moduleName;
    private String screenName;
    private boolean enableDataCapture;
    private String loginId;
    private Map<Long, String> elementIds;
    private String businessUnit;
    private Map<Long, String> elementSpecData;

    public EnableCustomDataCaptureRequestDTO(long moduleFk, long moduleRev, String moduleName, String screenName, boolean enableDataCapture, String loginId, String businessUnit) {
        this.moduleFk = moduleFk;
        this.moduleRev = moduleRev;
        this.moduleName = moduleName;
        this.screenName = screenName;
        this.enableDataCapture = enableDataCapture;
        this.loginId = loginId;
        this.businessUnit = businessUnit;
    }

    public EnableCustomDataCaptureRequestDTO() {
    }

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

    public Map<Long, String> getElementIds() {
        return elementIds;
    }

    public void setElementIds(Map<Long, String> elementIds) {
        this.elementIds = elementIds;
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

    public Map<Long, String> getElementSpecData() {
        return elementSpecData;
    }

    public void setElementSpecData(Map<Long, String> elementSpecData) {
        this.elementSpecData = elementSpecData;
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

    @Override
    public String toString() {
        StringBuilder eltIdsInfo = new StringBuilder("");
        if(elementIds != null && !elementIds.isEmpty()) {
           Iterator<Map.Entry<Long, String>> elementIdsEntryIter = elementIds.entrySet().iterator();
            Map.Entry<Long, String> elementIdsEntry = null;
           while(elementIdsEntryIter.hasNext()) {
               elementIdsEntry = elementIdsEntryIter.next();
               eltIdsInfo.append("[" + elementIdsEntry.getKey() + ", " + elementIdsEntry.getValue() + "]");
           }
        }
        StringBuilder objStrBuilder = new StringBuilder(500)
                .append("\n EnableCustomDataCaptureRequestDTO BEGINS")
                .append("\n moduleFk : ")
                .append(moduleFk)
                .append("\n moduleRev : ")
                .append(moduleRev)
                .append("\n moduleName : ")
                .append(moduleName)
                .append("\n screenName : ")
                .append(screenName)
                .append("\n enableDataCapture : ")
                .append(enableDataCapture)
                .append("\n loginId : ")
                .append(loginId)
                .append("\n businessUnit : ")
                .append(businessUnit)
                .append("\n elementIds : {")
                .append(eltIdsInfo)
                .append("}")
                .append("\n EnableCustomDataCaptureRequestDTO ENDS");
        return objStrBuilder.toString();
    }
    
}
