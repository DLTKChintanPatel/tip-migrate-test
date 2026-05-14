package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;
import java.util.Date;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;


@Entity
@Table(name = "NC_CONCLUSION_POPUP")
public class NcConclusionPopup extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_CONCLUSION_POPUP_PK")
    private long ncConclusionPopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;
    @Column(name = "COMMENTS_MTSN", nullable = false)
    private long commentsMtsn;
    @Column(name = "ATTACHMENT_GRP", nullable = false)
    private long attachmentGrp;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "METHOD_CODE", length = 6)
    private String methodCode;
    @Column(name = "RESULT_CODE", length = 6)
    private String resultCode;
    @Column(name = "CONCLUSION_CODE", length = 6)
    private String conclusionCode;
    @Column(name = "REMEDIAL_ACTION_CODE", length = 6)
    private String remedialActionCode;

    //non-DB field
    @Transient
    private String commentsText;
    @Transient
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