// LINT_TAG EF95915C36A3A7E273656E00009C704366CD9EA7BC9E14925836BBF53F6CDC03
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqadatamodel.dto;

/**
 * author: mwi
 */

public class PurchasingDetailRequestDTO {
    private String poNumber;
    private Long poLine;
    private String businessUnit;
    private String masterBusinessUnit;
    private Long releaseNumber;
    private long shipmentNumber;
    private String receiverNumber;

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public Long getPoLine() {
        return poLine;
    }

    public void setPoLine(Long poLine) {
        this.poLine = poLine;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getMasterBusinessUnit() {
        return masterBusinessUnit;
    }

    public void setMasterBusinessUnit(String masterBusinessUnit) {
        this.masterBusinessUnit = masterBusinessUnit;
    }

    public Long getReleaseNumber() {
        return releaseNumber;
    }

    public void setReleaseNumber(Long releaseNumber) {
        this.releaseNumber = releaseNumber;
    }

    public long getShipmentNumber() {
        return shipmentNumber;
    }

    public void setShipmentNumber(long shipmentNumber) {
        this.shipmentNumber = shipmentNumber;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }
    
    
    
    public boolean validate() throws Exception {
        boolean result; //= super.validate(); //To change body of generated methods, choose Tools | Templates.
        if (this.getBusinessUnit() == null) {
            String message = "Purchasing Detail request expects a value for the following : \nReceived the values :\nBusiness Unit : " + getBusinessUnit();
            throw new IllegalArgumentException(message);
        } 
        result = true;
        
        return result;
    }
        
}


