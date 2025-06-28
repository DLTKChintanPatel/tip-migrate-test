/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.domain;

import java.math.BigDecimal;
import static java.util.Objects.isNull;

/**
 *
 * @author mwi
 */
public class SupplierNcLetterAndLineLevel {
    private long scsn;
    private String ncLetter;
    private Long lineNumber;
    private String causeCode;
    private String disposition;
    private BigDecimal lineQty;
    
    
    public SupplierNcLetterAndLineLevel(Object[] queryResult) {
        if (!isNull(queryResult[0])) {
            long sn = ((BigDecimal)queryResult[0]).longValue();
            this.scsn = sn;
        }
        this.ncLetter = (String)queryResult[1];
        if (!isNull(queryResult[2])) {
            long ln = ((BigDecimal)queryResult[2]).longValue();
            this.lineNumber = ln;
        }
        this.causeCode = (String)queryResult[3];
        this.disposition = (String)queryResult[4];
        this.lineQty = (BigDecimal)queryResult[5];
    }

    public long getScsn() {
        return scsn;
    }

    public void setScsn(long scsn) {
        this.scsn = scsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

}