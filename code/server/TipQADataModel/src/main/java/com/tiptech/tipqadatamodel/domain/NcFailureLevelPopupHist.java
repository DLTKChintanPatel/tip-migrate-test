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
@Table(name = "NC_FAILURE_LEVEL_POPUP_HIST")
public class NcFailureLevelPopupHist extends DomainBase {
    @Column(name = "ADD_ATTACHMENT_GRP", nullable = false)
    private long addAttachmentGrp;
    @Column(name = "ADD_COMMENTS_MTSN")
    private long addCommentsMtsn;
    @Column(name = "ADD_COMMENTS_REVISED", length = 1)
    private String addCommentsRevised;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "COMP_LVL_ATTACHMENT_GRP", nullable = false)
    private long compLvlAttachmentGrp;
    @Column(name = "COMP_LVL_DATE_CODE", length = 20)
    private String compLvlDateCode;
    @Column(name = "COMP_LVL_DEFECT_CODE", length = 8)
    private String compLvlDefectCode;
    @Column(name = "COMP_LVL_FAILURE_MTSN")
    private long compLvlFailureMtsn;
    @Column(name = "COMP_LVL_FAILURE_REVISED", length = 1)
    private String compLvlFailureRevised;
    @Column(name = "COMP_LVL_FAULT_CORRECTED", nullable = false, length = 1)
    private String compLvlFaultCorrected;
    @Column(name = "COMP_LVL_PART_NUMBER", length = 50)
    private String compLvlPartNumber;
    @Column(name = "COMP_LVL_REF_DESIGNATOR", length = 15)
    private String compLvlRefDesignator;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED")
    private Date dateModified;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "NC_FAILURE_LEVEL_POPUP_PK")
    private long ncFailureLevelPopupPk;
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_FAILURE_LEVEL_POP_HIST_PK")
    private long ncFailureLevelPopupHistPk;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "NC_LETTER_ORD")
    private long ncLetterOrd;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "REVISION", nullable = false)
    private long revision;
    @Column(name = "SUB_LVL_ATTACHMENT_GRP", nullable = false)
    private long subLvlAttachmentGrp;
    @Column(name = "SUB_LVL_CAUSE_CODE", length = 3)
    private String subLvlCauseCode;
    @Column(name = "SUB_LVL_DEFECT_CODE", length = 8)
    private String subLvlDefectCode;
    @Column(name = "SUB_LVL_FAILURE_MTSN")
    private long subLvlFailureMtsn;
    @Column(name = "SUB_LVL_FAILURE_REVISED", length = 255)
    private String subLvlFailureRevised;
    @Column(name = "SUB_LVL_PART_NUMBER", length = 100)
    private String subLvlPartNumber;
    @Column(name = "SUB_LVL_SERIALNUM", length = 50)
    private String subLvlSerialNum;
    @Column(name = "WHO_MODIFIED", length = 100)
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