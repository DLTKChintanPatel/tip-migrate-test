// LINT_TAG D41D75A01EE3841BBAA2303AB3E5AF80C9BFDC6ACB165815B626A8019B2A5B6C
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author SriHarsha
 */
public class GtLocationRequestDTO extends BaseRequestDTO {

    private Long gtLocationPk;
    private String location;
    private String locationDesc;
    private String stockRoom;
    private String gtype;
    private String businessUnit;
    private String RStatus;
    private String primaryGtLocationContact;
    private String secondaryGtLocationContact;
    private String alternateGtLocationContact;
    private boolean isNew;

    public boolean isIsNew() {
        return isNew;
    }

    public void setIsNew(boolean isNew) {
        this.isNew = isNew;
    }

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

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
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

    public Long getGtLocationPk() {
        return gtLocationPk;
    }

    public void setGtLocationPk(Long gtLocationPk) {
        this.gtLocationPk = gtLocationPk;
    }
    
    

}
