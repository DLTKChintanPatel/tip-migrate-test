// LINT_TAG 86A3F977A2E67F287E257EC76D9E00E0437D56918FCBBF2DEE16D75E19A780C4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

/**
 *
 * @author Dhaivat
 */
public class CheckOutToCustScreenInfoObj {
    private String customer;
    private String programCode;
    private String contract;
    private String packingSlipMsNumDD250;
    private String packingSlipMsNumDD1149;
    private String shippingDocuments;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateOfShipperDocument;
    private String shipperAuthDoc;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateSent;
    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateOfExpectedReturn;
    private Date shipperAuthDate;
    private String commentsText;
    private boolean sendNotifToProgram;

    public String getCustomer() {
        return customer;
    }

    public void setCustomer(String customer) {
        this.customer = customer;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }

    public String getContract() {
        return contract;
    }

    public void setContract(String contract) {
        this.contract = contract;
    }

    public String getPackingSlipMsNumDD250() {
        return packingSlipMsNumDD250;
    }

    public void setPackingSlipMsNumDD250(String packingSlipMsNumDD250) {
        this.packingSlipMsNumDD250 = packingSlipMsNumDD250;
    }
    public Date getDateOfExpectedReturn() {
        return dateOfExpectedReturn;
    }

    public void setDateOfExpectedReturn(Date dateOfExpectedReturn) {
        this.dateOfExpectedReturn = dateOfExpectedReturn;
    }

    public String getPackingSlipMsNumDD1149() {
        return packingSlipMsNumDD1149;
    }

    public void setPackingSlipMsNumDD1149(String packingSlipMsNumDD1149) {
        this.packingSlipMsNumDD1149 = packingSlipMsNumDD1149;
    }

    public String getShippingDocuments() {
        return shippingDocuments;
    }

    public void setShippingDocuments(String shippingDocuments) {
        this.shippingDocuments = shippingDocuments;
    }

    public Date getDateOfShipperDocument() {
        return dateOfShipperDocument;
    }

    public void setDateOfShipperDocument(Date dateOfShipperDocument) {
        this.dateOfShipperDocument = dateOfShipperDocument;
    }

    public String getShipperAuthDoc() {
        return shipperAuthDoc;
    }

    public void setShipperAuthDoc(String shipperAuthDoc) {
        this.shipperAuthDoc = shipperAuthDoc;
    }

    public Date getDateSent() {
        return dateSent;
    }

    public void setDateSent(Date dateSent) {
        this.dateSent = dateSent;
    }

    public Date getShipperAuthDate() {
        return shipperAuthDate;
    }

    public void setShipperAuthDate(Date shipperAuthDate) {
        this.shipperAuthDate = shipperAuthDate;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public boolean isSendNotifToProgram() {
        return sendNotifToProgram;
    }

    public void setSendNotifToProgram(boolean sendNotifToProgram) {
        this.sendNotifToProgram = sendNotifToProgram;
    }
    
    
    
}
