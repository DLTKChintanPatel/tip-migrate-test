// LINT_TAG 709DCFF17C55538CE13999B857F0F2812222B76DB34C613E11C54BC7E23635A4
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;

/**
 *
 * @author sazzad
 */
public class NcLineDDTO{
    
    private String ncLetter;
    private String processCode;
    private String defectCode;
    private BigDecimal lineQty;
    private BigDecimal predispositionQty;
    private BigDecimal closureQty;
    private Long lineNumber;
    private String disposition;
    private String disLongDesc;
    private String causeCode;

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public BigDecimal getPredispositionQty() {
        return predispositionQty;
    }

    public void setPredispositionQty(BigDecimal predispositionQty) {
        this.predispositionQty = predispositionQty;
    }

    public BigDecimal getClosureQty() {
        return closureQty;
    }

    public void setClosureQty(BigDecimal closureQty) {
        this.closureQty = closureQty;
    }

    public Long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(Long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getDisLongDesc() {
        return disLongDesc;
    }

    public void setDisLongDesc(String disLongDesc) {
        this.disLongDesc = disLongDesc;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    
}
