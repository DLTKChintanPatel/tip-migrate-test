
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;

/**
 *
 * @author Anand
 */
public class RiCustomDataSaveRequestDTO {
    private List<NcCustomElementDataDTO> customElementsData;
    private String loginId;
    private long risn;
    private String screenName;
    private String businessUnit;

    public List<NcCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<NcCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
    }

    public long getRisn() {
        return risn;
    }

    public void setRisn(long risn) {
        this.risn = risn;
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
        if (this.getRisn() == 0 && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Custom element save data request expects a value for the following : \nReceived the values :"
                    +"\nRISN : " + this.getRisn()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }
}
