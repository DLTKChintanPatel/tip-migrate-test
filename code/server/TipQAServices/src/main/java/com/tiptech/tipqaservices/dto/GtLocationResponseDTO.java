// LINT_TAG FD6A2C3F033DF7EB07D87390F138501CCF91268C18BF878F2EF4E00FD95A73DC
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
/**
 *
 * @author SriHarsha
 */
public class GtLocationResponseDTO extends BaseDTO {

    private long gtLocationPk;
    private String location;
    private String locationDesc;
    private String stockRoom;
    private String gtype;
    private String businessUnit;
    private String RStatus;
    private String primaryGtLocationContact;
    private String secondaryGtLocationContact;
    private String alternateGtLocationContact;
    private String revisedBy;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateRevised;

    public String getRevisedBy() {
        return revisedBy;
    }

    public void setRevisedBy(String revisedBy) {
        this.revisedBy = revisedBy;
    }

    public Date getDateRevised() {
        return dateRevised;
    }

    public void setDateRevised(Date dateRevised) {
        this.dateRevised = dateRevised;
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

    public long getGtLocationPk() {
        return gtLocationPk;
    }

    public void setGtLocationPk(long gtLocationPk) {
        this.gtLocationPk = gtLocationPk;
    }
    
    

}
