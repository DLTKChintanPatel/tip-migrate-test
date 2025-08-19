package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

public class NcMarineLocationPopup extends DomainBase {
    private long ncLocationPopupPk;
    private long ncsn;
    private String ncLetter;
    private long lineNumber;
    private Long ncLetterOrd;
    private String businessUnit;
    private String frameDimension;
    private String aftForwardFrame;
    private String frameNumber;
    private String longitudinal;
    private String longitudinalDimension;
    private String portCentStarbFrame;
    private String deckDimension;
    private String aboveBelowDeckLevel;
    private String deckLevel;
    private String compartment1;
    private String compartment2;
    private String compartment3;
    private String compartment4;
    private String compartment5;
    private String compartment6;
    private Long locationCommentMtsn;
    private String module;
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    private Date dateModified;

    //non-DB field
    private String commentsText;
    private String isCommentsRevised;
    private String aboveBelowDeckLevelValForReport;
    private String portCentStarbFrameValForReport;
    private String aftForwardFrameValForReport;
    private String dateModifiedForReport;

    // non-DB field for report only
    @JsonIgnore
    private List<MemoTextForReportDTO> commentsContent;

    public long getNcLocationPopupPk() {
        return ncLocationPopupPk;
    }

    public void setNcLocationPopupPk(long ncLocationPopupPk) {
        this.ncLocationPopupPk = ncLocationPopupPk;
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

    public long getLineNumber() {
        return lineNumber;
    }

    public void setLineNumber(long lineNumber) {
        this.lineNumber = lineNumber;
    }

    public Long getNcLetterOrd() {
        return ncLetterOrd;
    }

    public void setNcLetterOrd(Long ncLetterOrd) {
        this.ncLetterOrd = ncLetterOrd;
    }

    public String getBusinessUnit() {
        return businessUnit;
    }

    public void setBusinessUnit(String businessUnit) {
        this.businessUnit = businessUnit;
    }

    public String getFrameDimension() {
        return frameDimension;
    }

    public void setFrameDimension(String frameDimension) {
        this.frameDimension = frameDimension;
    }

    public String getAftForwardFrame() {
        return aftForwardFrame;
    }

    public void setAftForwardFrame(String aftForwardFrame) {
        this.aftForwardFrame = aftForwardFrame;
    }

    public String getFrameNumber() {
        return frameNumber;
    }

    public void setFrameNumber(String frameNumber) {
        this.frameNumber = frameNumber;
    }

    public String getLongitudinal() {
        return longitudinal;
    }

    public void setLongitudinal(String longitudinal) {
        this.longitudinal = longitudinal;
    }

    public String getLongitudinalDimension() {
        return longitudinalDimension;
    }

    public void setLongitudinalDimension(String longitudinalDimension) {
        this.longitudinalDimension = longitudinalDimension;
    }

    public String getPortCentStarbFrame() {
        return portCentStarbFrame;
    }

    public void setPortCentStarbFrame(String portCentStarbFrame) {
        this.portCentStarbFrame = portCentStarbFrame;
    }

    public String getDeckDimension() {
        return deckDimension;
    }

    public void setDeckDimension(String deckDimension) {
        this.deckDimension = deckDimension;
    }

    public String getAboveBelowDeckLevel() {
        return aboveBelowDeckLevel;
    }

    public void setAboveBelowDeckLevel(String aboveBelowDeckLevel) {
        this.aboveBelowDeckLevel = aboveBelowDeckLevel;
    }

    public String getDeckLevel() {
        return deckLevel;
    }

    public void setDeckLevel(String deckLevel) {
        this.deckLevel = deckLevel;
    }

    public String getCompartment1() {
        return compartment1;
    }

    public void setCompartment1(String compartment1) {
        this.compartment1 = compartment1;
    }

    public String getCompartment2() {
        return compartment2;
    }

    public void setCompartment2(String compartment2) {
        this.compartment2 = compartment2;
    }

    public String getCompartment3() {
        return compartment3;
    }

    public void setCompartment3(String compartment3) {
        this.compartment3 = compartment3;
    }

    public String getCompartment4() {
        return compartment4;
    }

    public void setCompartment4(String compartment4) {
        this.compartment4 = compartment4;
    }

    public String getCompartment5() {
        return compartment5;
    }

    public void setCompartment5(String compartment5) {
        this.compartment5 = compartment5;
    }

    public String getCompartment6() {
        return compartment6;
    }

    public void setCompartment6(String compartment6) {
        this.compartment6 = compartment6;
    }

    public Long getLocationCommentMtsn() {
        return locationCommentMtsn;
    }

    public void setLocationCommentMtsn(Long locationCommentMtsn) {
        this.locationCommentMtsn = locationCommentMtsn;
    }

    public String getModule() {
        return module;
    }

    public void setModule(String module) {
        this.module = module;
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

    public String getAboveBelowDeckLevelValForReport() {
        return aboveBelowDeckLevelValForReport;
    }

    public void setAboveBelowDeckLevelValForReport(String aboveBelowDeckLevelValForReport) {
        this.aboveBelowDeckLevelValForReport = aboveBelowDeckLevelValForReport;
    }

    public String getPortCentStarbFrameValForReport() {
        return portCentStarbFrameValForReport;
    }

    public void setPortCentStarbFrameValForReport(String portCentStarbFrameValForReport) {
        this.portCentStarbFrameValForReport = portCentStarbFrameValForReport;
    }

    public String getAftForwardFrameValForReport() {
        return aftForwardFrameValForReport;
    }

    public void setAftForwardFrameValForReport(String aftForwardFrameValForReport) {
        this.aftForwardFrameValForReport = aftForwardFrameValForReport;
    }

    public String getDateModifiedForReport() {
        return dateModifiedForReport;
    }

    public void setDateModifiedForReport(String dateModifiedForReport) {
        this.dateModifiedForReport = dateModifiedForReport;
    }

    public List<MemoTextForReportDTO> getCommentsContent() {
        return commentsContent;
    }

    public void setCommentsContent(List<MemoTextForReportDTO> commentsContent) {
        this.commentsContent = commentsContent;
    }
}
