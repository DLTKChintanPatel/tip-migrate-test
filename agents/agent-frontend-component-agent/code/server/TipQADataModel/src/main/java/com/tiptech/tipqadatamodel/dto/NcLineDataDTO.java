// LINT_TAG 67461BA2BCEABCF2CBC63B523517D2E66707CBB1F1F0F486C6676B211CE7EF68
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */
package com.tiptech.tipqadatamodel.dto;

import java.math.BigDecimal;
import java.util.Date;

/**
 * This class is intended to carry the NCLineData payload. We can use this
 * object to contain the NCLine, NCLine_C, NCLine_D,... and all other NcLine
 * data.
 *
 */
public class NcLineDataDTO {

    /* NCLINE x data*/
    private long nclinePk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private String causeCode;
    private String disposition;
    private String loginid;
    private BigDecimal lineQty;
    private Long dispMtsn;
    private String dresp;
    private Date ndate;
    private String dispPn;
    private String dispPnSn;
    private Long childDocNcsn;
    private Long ncLetterOrd;
    private String popupComplete;
    private long attachmentGrp;
    private String businessUnit;
    private BigDecimal costOfQuality;
    private long revision;
    private String isTextRevised;
    private String routeCode;
    private String isPopupRevised;
    private String isAttachmentRevised;
    private String detailTaskPlanReq;
    private String isLetterDeleted;
    private String referenceDesignator;
    private Long investigationMtsn;
    private long attachmentGrpInvestigation;
    private String isInvestTextRevised;
    private String isInvestAttachmentRevised;
    private String splitToNcnumber;
    private String subTierSupplier;

    /* Nonconform data */
    private String ncnumber;
    private String ncWhoResp;
    private String ncStatus;
    
    private String mrpDisCode;

    public NcLineDataDTO() {
        super();
    }
    /* Getters and Setters */

    public long getNclinePk() {
        return nclinePk;
    }

    public void setNclinePk(long nclinePk) {
        this.nclinePk = nclinePk;
    }

    public void setNclinePk(BigDecimal nclinePk) {
        this.nclinePk = nclinePk.longValue();
    }
    
    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public void setNcsn(BigDecimal ncsn) {
        this.ncsn = ncsn.longValue();
    }
    
    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public void setLineNumber(BigDecimal lineNumber) {
        this.lineNumber = lineNumber.longValue();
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

    public String getLoginid() {
        return loginid;
    }

    public void setLoginid(String loginid) {
        this.loginid = loginid;
    }

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public Long getDispMtsn() {
        return dispMtsn;
    }

    public void setDispMtsn(Long dispMtsn) {
        this.dispMtsn = dispMtsn;
    }

    public void setDispMtsn(BigDecimal dispMtsn) {
        if (dispMtsn != null) { this.dispMtsn = dispMtsn.longValue(); };
    }
    
    public String getDresp() {
        return dresp;
    }

    public void setDresp(String dresp) {
        this.dresp = dresp;
    }

    public Date getNdate() {
        return ndate;
    }

    public void setNdate(Date ndate) {
        this.ndate = ndate;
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

    public Long getChildDocNcsn() {
        return childDocNcsn;
    }

    public void setChildDocNcsn(Long childDocNcsn) {
        this.childDocNcsn = childDocNcsn;
    }

    public void setChildDocNcsn(BigDecimal childDocNcsn) {
        if (childDocNcsn != null) { this.childDocNcsn = childDocNcsn.longValue(); };
    }
    
    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public void setNcLetterOrd(BigDecimal ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd.longValue();
    }
    
    public String getPopupComplete() {
        return popupComplete;
    }

    public void setPopupComplete(String popupComplete) {
        this.popupComplete = popupComplete;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public void setAttachmentGrp(BigDecimal attachmentGrp) {
        this.attachmentGrp = attachmentGrp.longValue();
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public BigDecimal getCostOfQuality() {
        return costOfQuality;
    }

    public void setCostOfQuality(BigDecimal costOfQuality) {
        this.costOfQuality = costOfQuality;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public void setRevision(BigDecimal revision) {
        this.revision = revision.longValue();
    }
    
    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
    }

    public String getRouteCode() {
        return routeCode;
    }

    public void setRouteCode(String routeCode) {
        this.routeCode = routeCode;
    }

    public String getIsPopupRevised() {
        return isPopupRevised;
    }

    public void setIsPopupRevised(String isPopupRevised) {
        this.isPopupRevised = isPopupRevised;
    }

    public String getIsAttachmentRevised() {
        return isAttachmentRevised;
    }

    public void setIsAttachmentRevised(String isAttachmentRevised) {
        this.isAttachmentRevised = isAttachmentRevised;
    }

    public String getDetailTaskPlanReq() {
        return detailTaskPlanReq;
    }

    public void setDetailTaskPlanReq(String detailTaskPlanReq) {
        this.detailTaskPlanReq = detailTaskPlanReq;
    }

    public String getIsLetterDeleted() {
        return isLetterDeleted;
    }

    public void setIsLetterDeleted(String isLetterDeleted) {
        this.isLetterDeleted = isLetterDeleted;
    }

    public String getReferenceDesignator() {
        return referenceDesignator;
    }

    public void setReferenceDesignator(String referenceDesignator) {
        this.referenceDesignator = referenceDesignator;
    }

    public Long getInvestigationMtsn() {
        return investigationMtsn;
    }

    public void setInvestigationMtsn(Long investigationMtsn) {
        this.investigationMtsn = investigationMtsn;
    }

    public void setInvestigationMtsn(BigDecimal investigationMtsn) {
        if (investigationMtsn != null) { this.investigationMtsn = investigationMtsn.longValue(); };
    }
    
    public long getAttachmentGrpInvestigation() {
        return attachmentGrpInvestigation;
    }

    public void setAttachmentGrpInvestigation(long attachmentGrpInvestigation) {
        this.attachmentGrpInvestigation = attachmentGrpInvestigation;
    }

    public void setAttachmentGrpInvestigation(BigDecimal attachmentGrpInvestigation) {
        this.attachmentGrpInvestigation = attachmentGrpInvestigation.longValue();
    }
    
    public String getIsInvestTextRevised() {
        return isInvestTextRevised;
    }

    public void setIsInvestTextRevised(String isInvestTextRevised) {
        this.isInvestTextRevised = isInvestTextRevised;
    }

    public String getIsInvestAttachmentRevised() {
        return isInvestAttachmentRevised;
    }

    public void setIsInvestAttachmentRevised(String isInvestAttachmentRevised) {
        this.isInvestAttachmentRevised = isInvestAttachmentRevised;
    }

    public String getSplitToNcnumber() {
        return splitToNcnumber;
    }

    public void setSplitToNcnumber(String splitToNcnumber) {
        this.splitToNcnumber = splitToNcnumber;
    }
    
    public String getSubTierSupplier() {
        return subTierSupplier;
    }

    public void setSubTierSupplier(String subTierSupplier) {
        this.subTierSupplier = subTierSupplier;
    }

    public String getNcnumber() {
        return ncnumber;
    }

    public void setNcnumber(String ncnumber) {
        this.ncnumber = ncnumber;
    }

    public String getNcWhoResp() {
        return ncWhoResp;
    }

    public void setNcWhoResp(String ncWhoResp) {
        this.ncWhoResp = ncWhoResp;
    }

    public String getNcStatus() {
        return ncStatus;
    }

    public void setNcStatus(String ncStatus) {
        this.ncStatus = ncStatus;
    }

    public String getMrpDisCode() {
        return mrpDisCode;
    }

    public void setMrpDisCode(String mrpDisCode) {
        this.mrpDisCode = mrpDisCode;
    }
}
