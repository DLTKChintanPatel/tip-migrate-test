// LINT_TAG EBC249894F2EF35C5AA727943F1D5C17E36A3F2E651730CF7AD8FCB3AB23E37F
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

    @Override
    public String toString() {
        return "LocationCodeListRequestDTO{" + "locateCode=" + locateCode + ", rStatus=" + rStatus + ", locateCodeDesc=" + locateCodeDesc + ", primaryLocationContact=" + primaryLocationContact + ", secondaryLocationContact=" + secondaryLocationContact + ", alternateLocationContact=" + alternateLocationContact + '}';
    }

}
