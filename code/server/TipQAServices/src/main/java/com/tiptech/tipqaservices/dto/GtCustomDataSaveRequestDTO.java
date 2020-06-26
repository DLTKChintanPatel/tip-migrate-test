// LINT_TAG 5ADB15D0C84E4A018CCFAB0071702133D8C0EFAFC4A14E60BA35B3B567680DCB

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class GtCustomDataSaveRequestDTO {
    private List<GtCustomElementDataDTO> customElementsData;
    private String loginId;
    private String toolNum;
    private String screenName;
    private String businessUnit;

    public List<GtCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<GtCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public String getToolNum() {
        return toolNum;
    }

    public void setToolNum(String toolNum) {
        this.toolNum = toolNum;
    }

    public String getScreenName() {
        return screenName;
    }

    public void setScreenName(String screenName) {
        this.screenName = screenName;
    }
    
    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    public boolean validate() throws Exception {
        boolean result;
        if (StringHelper.isNullorEmpty(this.getToolNum()) && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Custom element save data request expects a value for the following : \nReceived the values :"
                    +"\nToolNum : " + this.getToolNum()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
