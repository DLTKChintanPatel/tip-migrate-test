// LINT_TAG 3E0B692F96938F5F116CA0F541D3EAABC52956BA8AA34E2E21AFBF866DF3BAC8
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.util.StringHelper;
import java.util.List;


public class NcCustomDataGetRequestDTO {
    
    private List<Long> elementId;
    private long ncsn;
    private String ncLetter;
    private long ncLine;
    private String screenName;
    private String businessUnit;

    public List<Long> getElementId() {
        return elementId;
    }

    public void setElementId(List<Long> elementId) {
        this.elementId = elementId;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getNcLine() {
        return ncLine;
    }

    public void setNcLine(long ncLine) {
        this.ncLine = ncLine;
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
        if (this.getNcsn()== 0 && StringHelper.isNullorEmpty(this.getScreenName()) && StringHelper.isNullorEmpty(this.getBusinessUnit())) {
            String message = "Nc custom element get saved data request expects a value for the following : \nReceived the values :"
                    +"\nNCSN : " + this.getNcsn()
                    +"\nbusinessUnit : " + this.getBusinessUnit()
                    +"\nscreenName : " + this.getScreenName();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        return result;
    }

}
