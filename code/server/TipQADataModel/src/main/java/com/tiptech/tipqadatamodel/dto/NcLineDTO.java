/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

/**
 *
 * @author lgh
 */
public class NcLineDTO {
    private long ncsn;
    private String ncLetter;
    private String businessUnit;
    private String defectCode;
    private String description;
    private long defectQty;
    private long descriptionMTSN;
    private long attachmentGrp;
    private String dispPN;
    private String dispPNSN;
    private String referenceDesignator; 

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getDefectCode() {
        return defectCode;
    }

    public void setDefectCode(String defectCode) {
        this.defectCode = defectCode;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public long getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(long defectQty) {
        this.defectQty = defectQty;
    }

    public long getDescriptionMTSN() {
        return descriptionMTSN;
    }

    public void setDescriptionMTSN(long descriptionMTSN) {
        this.descriptionMTSN = descriptionMTSN;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getDispPN() {
        return dispPN;
    }

    public void setDispPN(String dispPN) {
        this.dispPN = dispPN;
    }

    public String getDispPNSN() {
        return dispPNSN;
    }

    public void setDispPNSN(String dispPNSN) {
        this.dispPNSN = dispPNSN;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }
}
