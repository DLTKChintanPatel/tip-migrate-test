// LINT_TAG AF53BD949CE4612CB30F0AC328B2F3E65B6F7E6F2A7AFB7A818AEFB360971A21
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;

/**
 *
 * @author SriHarsha
 */
public class GtLocationResponseDTO extends BaseDTO {

    private String location;
    private String locationDesc;
    private String stockRoom;
    private String gtype;
    private String primaryGtLocationContact;
    private String secondaryGtLocationContact;
    private String alternateGtLocationContact;

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public String getLocationDesc() {
        return locationDesc;
    }

    public void setLocationDesc(String locationDesc) {
        this.locationDesc = locationDesc;
    }

    public String getStockRoom() {
        return stockRoom;
    }

    public void setStockRoom(String stockRoom) {
        this.stockRoom = stockRoom;
    }

    public String getGtype() {
        return gtype;
    }

    public void setGtype(String gtype) {
        this.gtype = gtype;
    }

    public String getPrimaryGtLocationContact() {
        return primaryGtLocationContact;
    }

    public void setPrimaryGtLocationContact(String primaryGtLocationContact) {
        this.primaryGtLocationContact = primaryGtLocationContact;
    }

    public String getSecondaryGtLocationContact() {
        return secondaryGtLocationContact;
    }

    public void setSecondaryGtLocationContact(String secondaryGtLocationContact) {
        this.secondaryGtLocationContact = secondaryGtLocationContact;
    }

    public String getAlternateGtLocationContact() {
        return alternateGtLocationContact;
    }

    public void setAlternateGtLocationContact(String alternateGtLocationContact) {
        this.alternateGtLocationContact = alternateGtLocationContact;
    }

}
