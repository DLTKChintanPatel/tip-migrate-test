package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class NcDeviceHistoryPopup extends DomainBase {
    private long ncDeviceHistoryPopupPk;
    private long ncsn;
    private String businessUnit;
    private String ncLetter;
    private long ncLetterOrd;
    private String whoModified;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateModified;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date manufactureDate;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date expirationDate;

    private String investRequired;
    private String investAssignedTo;

    @JsonSerialize(using = UTCDateSerializer.class)
    @JsonDeserialize(using = UTCDateDeserializer.class)
    private Date dateInvestAssigned;

    private Long commentsMtsn;
    private long attachmentGrp;
    private long revision;

    //non-DB field
    private String commentsText;
    private String isCommentsRevised;
    private String complaintCode;
    private String complaintDesc;
    private String dateModifiedForReport;
    @JsonIgnore
    private List<MemoTextForReportDTO> commentsContent;
 
    public long getNcDeviceHistoryPopupPk() {
        return ncDeviceHistoryPopupPk;
    }

    public void setNcDeviceHistoryPopupPk(long ncDeviceHistoryPopupPk) {
        this.ncDeviceHistoryPopupPk = ncDeviceHistoryPopupPk;
    }

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getNcLetter() {
        return ncLetter;
    }

    public void setNcLetter(String ncLetter) {
        this.ncLetter = ncLetter;
    }

    public long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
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

    public Date getManufactureDate() {
        return manufactureDate;
    }

    public void setManufactureDate(Date manufactureDate) {
        this.manufactureDate = manufactureDate;
    }

    public Date getExpirationDate() {
        return expirationDate;
    }

    public void setExpirationDate(Date expirationDate) {
        this.expirationDate = expirationDate;
    }

    public String getInvestRequired() {
        return investRequired;
    }

    public void setInvestRequired(String investRequired) {
        this.investRequired = investRequired;
    }

    public String getInvestAssignedTo() {
        return investAssignedTo;
    }

    public void setInvestAssignedTo(String investAssignedTo) {
        this.investAssignedTo = investAssignedTo;
    }

    public Date getDateInvestAssigned() {
        return dateInvestAssigned;
    }

    public void setDateInvestAssigned(Date dateInvestAssigned) {
        this.dateInvestAssigned = dateInvestAssigned;
    }

    public Long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(Long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getCommentsText() {
        return commentsText;
    }

    public void setCommentsText(String commentsText) {
        this.commentsText = commentsText;
    }

    public String getIsCommentsRevised() {
        return isCommentsRevised;
    }

    public void setIsCommentsRevised(String isCommentsRevised) {
        this.isCommentsRevised = isCommentsRevised;
    }

    public String getComplaintCode() {
        return complaintCode;
    }

    public void setComplaintCode(String complaintCode) {
        this.complaintCode = complaintCode;
    }

    public String getComplaintDesc() {
        return complaintDesc;
    }

    public void setComplaintDesc(String complaintDesc) {
        this.complaintDesc = complaintDesc;
    }
    
    public List<MemoTextForReportDTO> getCommentsContent() {
        return commentsContent;
    }

    public void setCommentsContent(List<MemoTextForReportDTO> commentsContent) {
        this.commentsContent = commentsContent;
    }

    public String getDateModifiedForReport() {
        return dateModifiedForReport;
    }

    public void setDateModifiedForReport(String dateModifiedForReport) {
        this.dateModifiedForReport = dateModifiedForReport;
    }
}
