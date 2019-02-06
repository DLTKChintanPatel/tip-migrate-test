// LINT_TAG CD360ED7D7ACEB2BC5C7EF46CD5C87B84B39DDD552D0F32CB083A972AAFB8417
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
    private Long modLinkSn;
    private String processCode;
    private String disposition;
    private String canumber;
    private String causeCode;
    private String complaintCode;
    private String ncDesc;
    private String ncInvestigation;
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

    public Long getModLinkSn() {
        return modLinkSn;
    }

    public void setModLinkSn(Long modLinkSn) {
        this.modLinkSn = modLinkSn;
    }
    
    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getProcessCode() {
        return processCode;
    }

    public void setProcessCode(String processCode) {
        this.processCode = processCode;
    }

    public String getDisposition() {
        return disposition;
    }

    public void setDisposition(String disposition) {
        this.disposition = disposition;
    }

    public String getCanumber() {
        return canumber;
    }

    public void setCanumber(String canumber) {
        this.canumber = canumber;
    }

    public String getCauseCode() {
        return causeCode;
    }

    public void setCauseCode(String causeCode) {
        this.causeCode = causeCode;
    }

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public String getNcDesc() {
        return ncDesc;
    }

    public void setNcDesc(String ncDesc) {
        this.ncDesc = ncDesc;
    }

    public String getNcInvestigation() {
        return ncInvestigation;
    }

    public void setNcInvestigation(String ncInvestigation) {
        this.ncInvestigation = ncInvestigation;
    }

    @Override
    public String toString() {
        return "NcLineDTO{" + "ncsn=" + ncsn + ", ncLetter=" + ncLetter + ", businessUnit=" + businessUnit + ", loginid=" + loginid + ", revision=" + revision + ", defectCode=" + defectCode + ", description=" + description + ", isTextRevised=" + isTextRevised + ", defectQty=" + defectQty + ", lineQty=" + lineQty + ", nclineMtsn=" + nclineMtsn + ", attachmentGrp=" + attachmentGrp + ", dispPn=" + dispPn + ", dispPnSn=" + dispPnSn + ", referenceDesignator=" + referenceDesignator + ", defectLocation=" + defectLocation + ", modLinkFrom=" + modLinkFrom + ", modLinkSn=" + modLinkSn + ", processCode=" + processCode + ", disposition=" + disposition + ", canumber=" + canumber + ", causeCode=" + causeCode + ", complaintCode=" + complaintCode + ", ncDesc=" + ncDesc + ", ncInvestigation=" + ncInvestigation + ", serials=" + serials + '}';
    }
    
    
}
