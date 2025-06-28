/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;



/**
 *
 * @author Kasim
 */
public class SnUpperLevelAuditTrailDTO {

    private BigDecimal ulRev;
    private String ulPartNumber;
    private String ulOperation;
    private String ulPartRev;
    private BigDecimal ulBomRev;
    private BigDecimal ulQuantity;

    public SnUpperLevelAuditTrailDTO(Object[] record) {
        this.ulRev = (BigDecimal) record[0];
        this.ulPartNumber = (String) record[1];
        this.ulOperation = (String) record[2];
        this.ulPartRev = (String) record[3];
        this.ulBomRev = (BigDecimal) record[4];
        this.ulQuantity = (BigDecimal) record[5];
    }

    public BigDecimal getUlRev() {
        return ulRev;
    }

    public void setUlRev(BigDecimal ulRev) {
        this.ulRev = ulRev;
    }

    public String getUlPartNumber() {
        return ulPartNumber;
    }

    public void setUlPartNumber(String ulPartNumber) {
        this.ulPartNumber = ulPartNumber;
    }

    public String getUlOperation() {
        return ulOperation;
    }

    public void setUlOperation(String ulOperation) {
        this.ulOperation = ulOperation;
    }

    public String getUlPartRev() {
        return ulPartRev;
    }

    public void setUlPartRev(String ulPartRev) {
        this.ulPartRev = ulPartRev;
    }

    public BigDecimal getUlBomRev() {
        return ulBomRev;
    }

    public void setUlBomRev(BigDecimal ulBomRev) {
        this.ulBomRev = ulBomRev;
    }

    public BigDecimal getUlQuantity() {
        return ulQuantity;
    }

    public void setUlQuantity(BigDecimal ulQuantity) {
        this.ulQuantity = ulQuantity;
    }

    
}
