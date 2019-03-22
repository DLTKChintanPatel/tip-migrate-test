// LINT_TAG C361D4EC4DB4B825DF2CF3B96F248B0D51E49B245E241E625561F21767F9D2
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;


public class CaCustomDataGetRequestDTO {
    
    private List<Long> elementId;
    private long casn;
    private String caLetter;
    private long caLine;
    private String screenName;
    private String businessUnit;

    public List<Long> getElementId() {
        return elementId;
    }

    public void setElementId(List<Long> elementId) {
        this.elementId = elementId;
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

    public long getCaLine() {
        return caLine;
    }

    public void setCaLine(long caLine) {
        this.caLine = caLine;
    }
    
    
    
    public boolean validate() throws Exception {
        boolean result;
        if (this.getCasn()== 0 && StringHelper.isNullorEmpty(this.getScreenName()) && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "CA custom element get saved data request expects a value for the following : \nReceived the values :"
                    +"\nCASN : " + this.getCasn()
                    +"\nbusinessUnit : " + this.getBusinessUnit()
                    +"\nscreenName : " + this.getScreenName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
