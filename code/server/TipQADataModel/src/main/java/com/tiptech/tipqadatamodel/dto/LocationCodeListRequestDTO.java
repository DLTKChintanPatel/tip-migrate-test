// LINT_TAG C1EF49EF0008A19253107651B7631FFD9C9E590F3476E2B40E6C39E8F6D6DCCA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author rs
 */
public class LocationCodeListRequestDTO extends BaseRequestDTO{
    private String locateCode;
    private String rStatus;
    private String locateCodeDesc;
    private String primaryLocationContact;
    private String secondaryLocationContact;
    private String alternateLocationContact;
    private String appliesToIm;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getrStatus() {
        return rStatus;
    }

    public void setrStatus(String rStatus) {
        this.rStatus = rStatus;
    }

    public String getLocateCodeDesc() {
        return locateCodeDesc;
    }

    public void setLocateCodeDesc(String locateCodeDesc) {
        this.locateCodeDesc = locateCodeDesc;
    }

    public String getPrimaryLocationContact() {
        return primaryLocationContact;
    }

    public void setPrimaryLocationContact(String primaryLocationContact) {
        this.primaryLocationContact = primaryLocationContact;
    }

    public String getSecondaryLocationContact() {
        return secondaryLocationContact;
    }

    public void setSecondaryLocationContact(String secondaryLocationContact) {
        this.secondaryLocationContact = secondaryLocationContact;
    }

    public String getAlternateLocationContact() {
        return alternateLocationContact;
    }

    public void setAlternateLocationContact(String alternateLocationContact) {
        this.alternateLocationContact = alternateLocationContact;
    }

    public String getAppliesToIm() {
        return appliesToIm;
    }

    public void setAppliesToIm(String appliesToIm) {
        this.appliesToIm = appliesToIm;
    }

    @Override
    public String toString() {
        return "LocationCodeListRequestDTO{" + "locateCode=" + locateCode + ", rStatus=" + rStatus + ", locateCodeDesc=" + locateCodeDesc + ", primaryLocationContact=" + primaryLocationContact + ", secondaryLocationContact=" + secondaryLocationContact + ", alternateLocationContact=" + alternateLocationContact + '}';
    }

}
