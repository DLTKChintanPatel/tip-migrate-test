// LINT_TAG 8816A949BC89C2B50668CC9F661BD0DA401A265F18C09CEC90E1427A64B8AF41
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

/**
 *
 * @author lgh
 */
public class NcLineDTO {
    private long ncsn;
    private String ncLetter;
    private String businessUnit;
    private String loginid;
    private long revision;
    private String defectCode;
    private String description;
    private String isTextRevised; 
    private BigDecimal defectQty;
    private BigDecimal lineQty;
    private long nclineMtsn;
    private long attachmentGrp;
    private String dispPn;
    private String dispPnSn;
    private String referenceDesignator; 
    private String defectLocation;
    private String modLinkFrom;
    private long modLinkSn;
    private List<String> serials;
    
    public NcLineDTO() {
        this.serials = new ArrayList<>();
    }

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

    public BigDecimal getDefectQty() {
        return defectQty;
    }

    public void setDefectQty(BigDecimal defectQty) {
        this.defectQty = defectQty;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }
    
    public long getNclineMtsn() {
        return nclineMtsn;
    }

    public void setNclineMtsn(long nclineMtsn) {
        this.nclineMtsn = nclineMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getDispPn() {
        return dispPn;
    }

    public void setDispPn(String dispPn) {
        this.dispPn = dispPn;
    }

    public String getDispPnSn() {
        return dispPnSn;
    }

    public void setDispPnSn(String dispPnSn) {
        this.dispPnSn = dispPnSn;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public List<String> getSerials() {
        return serials;
    }

    public void setSerials(List<String> serials) {
        this.serials = serials;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getDefectLocation() {
        return defectLocation;
    }

    public void setDefectLocation(String defectLocation) {
        this.defectLocation = defectLocation;
    }

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public String getModLinkFrom() {
        return modLinkFrom;
    }

    public void setModLinkFrom(String modLinkFrom) {
        this.modLinkFrom = modLinkFrom;
    }

    public long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }
    
    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }
}
