package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;

public class NcFailureLevelPopupHist extends DomainBase {
    private long addAttachmentGrp;
    private long addCommentsMtsn;
    private String addCommentsRevised;
    private String businessUnit;
    private long compLvlAttachmentGrp;
    private String compLvlDateCode;
    private String compLvlDefectCode;
    private long compLvlFailureMtsn;
    private String compLvlFailureRevised;
    private String compLvlFaultCorrected;
    private String compLvlPartNumber;
    private String compLvlRefDesignator;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;
    private long lineNumber;
    private long ncFailureLevelPopupPk;
    private long ncFailureLevelPopupHistPk;
    private String ncLetter;
    private long ncLetterOrd;
    private long ncsn;
    private long revision;
    private long subLvlAttachmentGrp;
    private String subLvlCauseCode;
    private String subLvlDefectCode;
    private long subLvlFailureMtsn;
    private String subLvlFailureRevised;
    private String subLvlPartNumber;
    private String subLvlSerialNum;
    private String whoModified;

    public long getAddAttachmentGrp() {
        return addAttachmentGrp;
    }

    public void setAddAttachmentGrp(long addAttachmentGrp) {
        this.addAttachmentGrp = addAttachmentGrp;
    }

    public long getAddCommentsMtsn() {
        return addCommentsMtsn;
    }

    public void setAddCommentsMtsn(long addCommentsMtsn) {
        this.addCommentsMtsn = addCommentsMtsn;
    }

    public String getAddCommentsRevised() {
        return addCommentsRevised;
    }

    public void setAddCommentsRevised(String addCommentsRevised) {
        this.addCommentsRevised = addCommentsRevised;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public long getCompLvlAttachmentGrp() {
        return compLvlAttachmentGrp;
    }

    public void setCompLvlAttachmentGrp(long compLvlAttachmentGrp) {
        this.compLvlAttachmentGrp = compLvlAttachmentGrp;
    }

    public String getCompLvlDateCode() {
        return compLvlDateCode;
    }

    public void setCompLvlDateCode(String compLvlDateCode) {
        this.compLvlDateCode = compLvlDateCode;
    }

    public String getCompLvlDefectCode() {
        return compLvlDefectCode;
    }

    public void setCompLvlDefectCode(String compLvlDefectCode) {
        this.compLvlDefectCode = compLvlDefectCode;
    }

    public long getCompLvlFailureMtsn() {
        return compLvlFailureMtsn;
    }

    public void setCompLvlFailureMtsn(long compLvlFailureMtsn) {
        this.compLvlFailureMtsn = compLvlFailureMtsn;
    }

    public String getCompLvlFailureRevised() {
        return compLvlFailureRevised;
    }

    public void setCompLvlFailureRevised(String compLvlFailureRevised) {
        this.compLvlFailureRevised = compLvlFailureRevised;
    }

    public String getCompLvlFaultCorrected() {
        return compLvlFaultCorrected;
    }

    public void setCompLvlFaultCorrected(String compLvlFaultCorrected) {
        this.compLvlFaultCorrected = compLvlFaultCorrected;
    }

    public String getCompLvlPartNumber() {
        return compLvlPartNumber;
    }

    public void setCompLvlPartNumber(String compLvlPartNumber) {
        this.compLvlPartNumber = compLvlPartNumber;
    }

    public String getCompLvlRefDesignator() {
        return compLvlRefDesignator;
    }

    public void setCompLvlRefDesignator(String compLvlRefDesignator) {
        this.compLvlRefDesignator = compLvlRefDesignator;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public long getNcFailureLevelPopupPk() {
        return ncFailureLevelPopupPk;
    }

    public void setNcFailureLevelPopupPk(long ncFailureLevelPopupPk) {
        this.ncFailureLevelPopupPk = ncFailureLevelPopupPk;
    }

    public long getNcFailureLevelPopupHistPk() {
        return ncFailureLevelPopupHistPk;
    }

    public void setNcFailureLevelPopupHistPk(long ncFailureLevelPopupHistPk) {
        this.ncFailureLevelPopupHistPk = ncFailureLevelPopupHistPk;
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

    public long getNcsn() {
        return ncsn;
    }

    public void setNcsn(long ncsn) {
        this.ncsn = ncsn;
    }

    public long getRevision() {
        return revision;
    }

    public void setRevision(long revision) {
        this.revision = revision;
    }

    public long getSubLvlAttachmentGrp() {
        return subLvlAttachmentGrp;
    }

    public void setSubLvlAttachmentGrp(long subLvlAttachmentGrp) {
        this.subLvlAttachmentGrp = subLvlAttachmentGrp;
    }

    public String getSubLvlCauseCode() {
        return subLvlCauseCode;
    }

    public void setSubLvlCauseCode(String subLvlCauseCode) {
        this.subLvlCauseCode = subLvlCauseCode;
    }

    public String getSubLvlDefectCode() {
        return subLvlDefectCode;
    }

    public void setSubLvlDefectCode(String subLvlDefectCode) {
        this.subLvlDefectCode = subLvlDefectCode;
    }

    public long getSubLvlFailureMtsn() {
        return subLvlFailureMtsn;
    }

    public void setSubLvlFailureMtsn(long subLvlFailureMtsn) {
        this.subLvlFailureMtsn = subLvlFailureMtsn;
    }

    public String getSubLvlFailureRevised() {
        return subLvlFailureRevised;
    }

    public void setSubLvlFailureRevised(String subLvlFailureRevised) {
        this.subLvlFailureRevised = subLvlFailureRevised;
    }

    public String getSubLvlPartNumber() {
        return subLvlPartNumber;
    }

    public void setSubLvlPartNumber(String subLvlPartNumber) {
        this.subLvlPartNumber = subLvlPartNumber;
    }

    public String getSubLvlSerialNum() {
        return subLvlSerialNum;
    }

    public void setSubLvlSerialNum(String subLvlSerialNum) {
        this.subLvlSerialNum = subLvlSerialNum;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }
}
