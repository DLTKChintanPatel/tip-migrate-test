// LINT_TAG F4C1B9DDBA0E8F14833C55F40FFED37617551F8F55E535A28241AECF9697D978
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToSupScreenInfoObj {
    private String supplier;
    private String siteCode;
    private String poNumber;
    private Long poLineNumber;
    private String shipperNumber;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using= JsonDateDetailedDeserializer.class)
    private Date dateOfShipperDocument;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateSent;
    @JsonSerialize(using=JsonDateDetailedSerializer.class)
    @JsonDeserialize(using=JsonDateDetailedDeserializer.class)
    private Date dateOfExpectedReturn;
    private String commentsText;
    private String activateSuppBySiteCode;

    public String getSupplier() {
        return supplier;
    }

    public void setSupplier(String supplier) {
        this.supplier = supplier;
    }

    public String getSiteCode() {
        return siteCode;
    }

    public void setSiteCode(String siteCode) {
        this.siteCode = siteCode;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLineNumber() {
        return poLineNumber;
    }

    public void setPoLineNumber(Long poLineNumber) {
        this.poLineNumber = poLineNumber;
    }

    public String getShipperNumber() {
        return shipperNumber;
    }

    public void setShipperNumber(String shipperNumber) {
        this.shipperNumber = shipperNumber;
    }

    public Date getDateOfShipperDocument() {
        return dateOfShipperDocument;
    }

    public void setDateOfShipperDocument(Date dateOfShipperDocument) {
        this.dateOfShipperDocument = dateOfShipperDocument;
    }

    public Date getDateSent() {
        return dateSent;
    }

    public void setDateSent(Date dateSent) {
        this.dateSent = dateSent;
    }

    public Date getDateOfExpectedReturn() {
        return dateOfExpectedReturn;
    }

    public void setDateOfExpectedReturn(Date dateOfExpectedReturn) {
        this.dateOfExpectedReturn = dateOfExpectedReturn;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public String getActivateSuppBySiteCode() {
        return activateSuppBySiteCode;
    }

    public void setActivateSuppBySiteCode(String activateSuppBySiteCode) {
        this.activateSuppBySiteCode = activateSuppBySiteCode;
    }
    
    
}
