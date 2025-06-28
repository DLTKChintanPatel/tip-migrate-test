// LINT_TAG C62056753ABD28A53890DA8E1667303F6A22C3A7224ABACC40B4768E977655F1
/*
 * To change this license header, choose License Headers in Project Properties.
 * To change this template file, choose Tools | Templates
 * and open the template in the editor.
 */

package com.tiptech.tipqaservices.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateSerializer;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.math.BigDecimal;
import java.util.Date;


public class ChComplaintDTO {
    
    //Common
    private long chsn;
    private String businessUnit;
    private long revision;
    private String chLetter;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    
    //ChComplaint
    private long chComplaintPk;
    private String eventLocation;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateOfIncident;
    private String complaintCode;
    private String deviceSiteLoc;
    private Long eventProbMtsn;
    private long attachmentGrp;
    private String popupComplete;
    private String isTextRevised;
    private String isPopupRevised;
    private String isAttachmentRevised;
    private BigDecimal lineQty;
    private Long chLetterOrd;
    private String isLetterDeleted;
    private String eventProblemDescription;
    
    //ChComplaintStd
    private long chComplaintStdPk;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateShipped;
    @JsonSerialize(using=JsonDateSerializer.class)
    @JsonDeserialize(using=JsonDateDeserializer.class)
    private Date dateWarrantyExp;
    private String productGroup;
    private String productSubGroup;
    private String elapsedTimeIndicator;
    private String environment;
    private String programCode;

    public long getChsn() {
        return chsn;
    }

    public void setChsn(long chsn) {
        this.chsn = chsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getChLetter() {
        return chLetter;
    }

    public void setChLetter(String chLetter) {
        this.chLetter = chLetter;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getChComplaintPk() {
        return chComplaintPk;
    }

    public void setChComplaintPk(long chComplaintPk) {
        this.chComplaintPk = chComplaintPk;
    }

    public String getEventLocation() {
        return eventLocation;
    }

    public void setEventLocation(String eventLocation) {
        this.eventLocation = eventLocation;
    }

    public Date getDateOfIncident() {
        return dateOfIncident;
    }

    public void setDateOfIncident(Date dateOfIncident) {
        this.dateOfIncident = dateOfIncident;
    }

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public String getDeviceSiteLoc() {
        return deviceSiteLoc;
    }

    public void setDeviceSiteLoc(String deviceSiteLoc) {
        this.deviceSiteLoc = deviceSiteLoc;
    }

    public Long getEventProbMtsn() {
        return eventProbMtsn;
    }

    public void setEventProbMtsn(Long eventProbMtsn) {
        this.eventProbMtsn = eventProbMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public String getPopupComplete() {
        return popupComplete;
    }

    public void setPopupComplete(String popupComplete) {
        this.popupComplete = popupComplete;
    }

    public String getIsTextRevised() {
        return isTextRevised;
    }

    public void setIsTextRevised(String isTextRevised) {
        this.isTextRevised = isTextRevised;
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

    public BigDecimal getLineQty() {
        return lineQty;
    }

    public void setLineQty(BigDecimal lineQty) {
        this.lineQty = lineQty;
    }

    public Long getChLetterOrd() {
        return chLetterOrd;
    }

    public void setChLetterOrd(Long chLetterOrd) {
        this.chLetterOrd = chLetterOrd;
    }

    public String getIsLetterDeleted() {
        return isLetterDeleted;
    }

    public void setIsLetterDeleted(String isLetterDeleted) {
        this.isLetterDeleted = isLetterDeleted;
    }

    public String getEventProblemDescription() {
        return eventProblemDescription;
    }

    public void setEventProblemDescription(String eventProblemDescription) {
        this.eventProblemDescription = eventProblemDescription;
    }

    public long getChComplaintStdPk() {
        return chComplaintStdPk;
    }

    public void setChComplaintStdPk(long chComplaintStdPk) {
        this.chComplaintStdPk = chComplaintStdPk;
    }

    public Date getDateShipped() {
        return dateShipped;
    }

    public void setDateShipped(Date dateShipped) {
        this.dateShipped = dateShipped;
    }

    public Date getDateWarrantyExp() {
        return dateWarrantyExp;
    }

    public void setDateWarrantyExp(Date dateWarrantyExp) {
        this.dateWarrantyExp = dateWarrantyExp;
    }

    public String getProductGroup() {
        return productGroup;
    }

    public void setProductGroup(String productGroup) {
        this.productGroup = productGroup;
    }

    public String getProductSubGroup() {
        return productSubGroup;
    }

    public void setProductSubGroup(String productSubGroup) {
        this.productSubGroup = productSubGroup;
    }

    public String getElapsedTimeIndicator() {
        return elapsedTimeIndicator;
    }

    public void setElapsedTimeIndicator(String elapsedTimeIndicator) {
        this.elapsedTimeIndicator = elapsedTimeIndicator;
    }

    public String getEnvironment() {
        return environment;
    }

    public void setEnvironment(String environment) {
        this.environment = environment;
    }

    public String getProgramCode() {
        return programCode;
    }

    public void setProgramCode(String programCode) {
        this.programCode = programCode;
    }
}
