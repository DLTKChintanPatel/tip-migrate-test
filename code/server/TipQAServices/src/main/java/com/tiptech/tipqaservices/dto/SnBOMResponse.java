// LINT_TAG 6872AA248076578C92D2FC629830A15AF81A1A63C0E592AED1812E46D8B7B4AA
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqaservices.dto;

/**
 *
 * @author Dhaivat
 */
public class SnBOMResponse {
    private String partNumber;
    private String partDesc;
    private long llUlsn;
    private long llsn;
    private String partType;
    private String businessUnit;

    public SnBOMResponse() {
    }
    
    

    public String getPartNumber() {
        return partNumber;
    }

    public void setPartNumber(String partNumber) {
        this.partNumber = partNumber;
    }

    public String getPartDesc() {
        return partDesc;
    }

    public void setPartDesc(String partDesc) {
        this.partDesc = partDesc;
    }

    public long getLlUlsn() {
        return llUlsn;
    }

    public void setLlUlsn(long llUlsn) {
        this.llUlsn = llUlsn;
    }

    public long getLlsn() {
        return llsn;
    }

    public void setLlsn(long llsn) {
        this.llsn = llsn;
    }

    public String getPartType() {
        return partType;
    }

    public void setPartType(String partType) {
        this.partType = partType;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }
    
    
    
}
