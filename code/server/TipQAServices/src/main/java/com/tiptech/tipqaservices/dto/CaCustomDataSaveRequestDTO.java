// LINT_TAG B65751D02CE6821DB895481454E714E4868495ADD243C90C47248C94AAE514C3
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;


public class CaCustomDataSaveRequestDTO {
    
    private List<CaCustomElementDataDTO> customElementsData;
    private String loginId;
    private long casn;
    private String caLetter;
    private String screenName;
    private String businessUnit;

    public String getLoginId() {
        return loginId;
    }

    public void setLoginId(String loginId) {
        this.loginId = loginId;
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
        if (this.getCasn()== 0 && StringHelper.isNullorEmpty(this.getScreenName()) && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "CA Custom element save data request expects a value for the following : \nReceived the values :"
                    +"\nCASN : " + this.getCasn()
                    +"\nscreenName : " + this.getScreenName()
                    +"\nbusinessUnit : " + this.getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

    public List<CaCustomElementDataDTO> getCustomElementsData() {
        return customElementsData;
    }

    public void setCustomElementsData(List<CaCustomElementDataDTO> customElementsData) {
        this.customElementsData = customElementsData;
    }

    public long getCasn() {
        return casn;
    }

    public void setCasn(long casn) {
        this.casn = casn;
    }

    public String getCaLetter() {
        return caLetter;
    }

    public void setCaLetter(String caLetter) {
        this.caLetter = caLetter;
    }
}
