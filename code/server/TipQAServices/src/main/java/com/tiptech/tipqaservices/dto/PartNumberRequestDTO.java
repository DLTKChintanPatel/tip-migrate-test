/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Anand
 */
public class PartNumberRequestDTO {
    
    private String supplierNum;
    private String businessUnit;
    private String poNumber;
    private long poLine;
    @Deprecated
    private Long releaseNum;

    public String getSupplierNum() {
        return supplierNum;
    }

    public void setSupplierNum(String supplierNum) {
        this.supplierNum = supplierNum;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getPoNumber() {
        return poNumber;
    }

    public void setPoNumber(String poNumber) {
        this.poNumber = poNumber;
    }

    public long getPoLine() {
        return poLine;
    }

    public void setPoLine(long poLine) {
        this.poLine = poLine;
    }

    @Deprecated
    public Long getReleaseNum() {
        return releaseNum;
    }

    @Deprecated
    public void setReleaseNum(Long releaseNum) {
        this.releaseNum = releaseNum;
    }
    
    
    
}
