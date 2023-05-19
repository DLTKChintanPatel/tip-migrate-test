// LINT_TAG DF91A73CDB2ACDF33BEC9A279170593323371A392E93A7A46AFEF92FFF707D4F
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.ElementSpecificDataDTO;
import com.tiptech.tipqadatamodel.util.StringHelper;

import java.util.List;


public class EnableCustomDataCaptureRequestDTO extends BaseRequestDTO {
    
    private long moduleFk;
    private long moduleRev;
    private String moduleName;
    private String screenName;
    private boolean enableDataCapture;
    private String loginId;
    private String businessUnit;
    private List<ElementSpecificDataDTO> elementSpecData;
    private String printLabel;
    private String labelHeader;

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

    public List<ElementSpecificDataDTO> getElementSpecData() {
        return elementSpecData;
    }

    public void setElementSpecData(List<ElementSpecificDataDTO> elementSpecData) {
        this.elementSpecData = elementSpecData;
    }

    public String getPrintLabel() {
        return printLabel;
    }

    public void setPrintLabel(String printLabel) {
        this.printLabel = printLabel;
    }

    public String getLabelHeader() {
        return labelHeader;
    }

    public void setLabelHeader(String labelHeader) {
        this.labelHeader = labelHeader;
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
        if(elementSpecData != null && elementSpecData.size() > 0) {
            for(ElementSpecificDataDTO specData : elementSpecData) {
                eltIdsInfo.append("[" + specData.getElementId() + ", " + specData.getIsRequired()  + "]");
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
