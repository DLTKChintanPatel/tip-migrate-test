package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import java.util.Date;


public class NcConclusionPopup extends DomainBase {
    private long ncConclusionPopupPk;
    private long ncsn;
    private String businessUnit;
    private String ncLetter;
    private long lineNumber;
    private long ncLetterOrd;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long commentsMtsn;
    private long attachmentGrp;
    private long revision;
    private String methodCode;
    private String resultCode;
    private String conclusionCode;
    private String remedialActionCode;

    //non-DB field
    private String commentsText;
    private String isCommentsRevised;

    public NcConclusionPopup() {}

    public NcConclusionPopup(long ncConclusionPopupPk, long ncsn, String businessUnit, String ncLetter, long lineNumber,
                             long ncLetterOrd, String whoModified, Date dateModified, long commentsMtsn, long attachmentGrp,
                             long revision, String methodCode, String resultCode, String conclusionCode, String remedialActionCode) {
        this.ncConclusionPopupPk = ncConclusionPopupPk;
        this.ncsn = ncsn;
        this.businessUnit = businessUnit;
        this.ncLetter = ncLetter;
        this.lineNumber = lineNumber;
        this.ncLetterOrd = ncLetterOrd;
        this.whoModified = whoModified;
        this.dateModified = dateModified;
        this.commentsMtsn = commentsMtsn;
        this.attachmentGrp = attachmentGrp;
        this.revision = revision;
        this.methodCode = methodCode;
        this.resultCode = resultCode;
        this.conclusionCode = conclusionCode;
        this.remedialActionCode = remedialActionCode;
    }

    public long getNcConclusionPopupPk() {
        return ncConclusionPopupPk;
    }

    public void setNcConclusionPopupPk(long ncConclusionPopupPk) {
        this.ncConclusionPopupPk = ncConclusionPopupPk;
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

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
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

    public long getCommentsMtsn() {
        return commentsMtsn;
    }

    public void setCommentsMtsn(long commentsMtsn) {
        this.commentsMtsn = commentsMtsn;
    }

    public long getAttachmentGrp() {
        return attachmentGrp;
    }

    public void setAttachmentGrp(long attachmentGrp) {
        this.attachmentGrp = attachmentGrp;
    }

    public Long getRevision() {
        if(revision == 0) {
            return null;
        }
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public String getMethodCode() {
        return methodCode;
    }

    public void setMethodCode(String methodCode) {
        this.methodCode = methodCode;
    }

    public String getResultCode() {
        return resultCode;
    }

    public void setResultCode(String resultCode) {
        this.resultCode = resultCode;
    }

    public String getConclusionCode() {
        return conclusionCode;
    }

    public void setConclusionCode(String conclusionCode) {
        this.conclusionCode = conclusionCode;
    }

    public String getRemedialActionCode() {
        return remedialActionCode;
    }

    public void setRemedialActionCode(String remedialActionCode) {
        this.remedialActionCode = remedialActionCode;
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
}