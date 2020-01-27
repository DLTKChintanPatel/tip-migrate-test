/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author Dhaivat
 */
public class RiRecMinimalInfoObj {
    private BigDecimal risn;
    private String businessUnit;
    private String receiverNumber;
    private String riStatus;

    public RiRecMinimalInfoObj() {
    }
    
    public RiRecMinimalInfoObj(Object[] elem) {
        this.risn = ((BigDecimal) elem[0]);
        this.businessUnit = (String)elem[1];
        this.receiverNumber = (String)elem[2];
        this.riStatus = (String)elem[3];
    }
    

    public BigDecimal getRisn() {
        return risn;
    }

    public void setRisn(BigDecimal risn) {
        this.risn = risn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getReceiverNumber() {
        return receiverNumber;
    }

    public void setReceiverNumber(String receiverNumber) {
        this.receiverNumber = receiverNumber;
    }

    public String getRiStatus() {
        return riStatus;
    }

    public void setRiStatus(String riStatus) {
        this.riStatus = riStatus;
    }
    
    
}
