// LINT_TAG C784756DEAC80A54A866DFB411D4A696CE63CA0D14B14A24F36BA5C3E36AAF1D
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author mwi
 */
public class QIFMeasurementDataDTO {
        
    private String critCode;
    private Long failQty;
    private Long passQty;
    private Long rejectQty;
    private String attribute;
    private String measure;
    private String serialNumber;

    public String getCritCode() {
        return critCode;
    }

    public void setCritCode(String critCode) {
        this.critCode = critCode;
    }

    public Long getFailQty() {
        return failQty;
    }

    public void setFailQty(Long failQty) {
        this.failQty = failQty;
    }

    public Long getPassQty() {
        return passQty;
    }

    public void setPassQty(Long passQty) {
        this.passQty = passQty;
    }

    public Long getRejectQty() {
        return rejectQty;
    }

    public void setRejectQty(Long rejectQty) {
        this.rejectQty = rejectQty;
    }

    public String getAttribute() {
        return attribute;
    }

    public void setAttribute(String attribute) {
        this.attribute = attribute;
    }

    public String getMeasure() {
        return measure;
    }

    public void setMeasure(String measure) {
        this.measure = measure;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }
        
}
