// LINT_TAG A985CD5B47ED6AE38C01B3D67F449B169404CEAB4B98307176D7BE6B4C3CD58D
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
    private String RStatus;
    private String locateCodeDesc;
    private String primaryLocationContact;
    private String secondaryLocationContact;
    private String alternateLocationContact;

    public String getLocateCode() {
        return locateCode;
    }

    public void setLocateCode(String locateCode) {
        this.locateCode = locateCode;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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
}
