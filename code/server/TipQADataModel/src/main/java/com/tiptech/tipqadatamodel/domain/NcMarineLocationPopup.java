package com.tiptech.tipqadatamodel.domain;

import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.dto.MemoTextForReportDTO;
import com.tiptech.tipqadatamodel.util.UTCDateDeserializer;
import com.tiptech.tipqadatamodel.util.UTCDateSerializer;

import java.util.Date;
import java.util.List;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.persistence.Transient;

@Entity
@Table(name = "NC_MARINE_LOCATION_POPUP")
public class NcMarineLocationPopup extends DomainBase {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    @Column(name = "NC_MARINE_LOCATION_POPUP_PK")
    private long ncLocationPopupPk;
    @Column(name = "NCSN", nullable = false)
    private long ncsn;
    @Column(name = "NC_LETTER", nullable = false, length = 2)
    private String ncLetter;
    @Column(name = "LINE_NUMBER", nullable = false)
    private long lineNumber;
    @Column(name = "NC_LETTER_ORD")
    private Long ncLetterOrd;
    @Column(name = "BUSINESS_UNIT", nullable = false, length = 3)
    private String businessUnit;
    @Column(name = "FRAME_DIMENSION", length = 30)
    private String frameDimension;
    @Column(name = "AFT_FORWARD_FRAME", length = 1)
    private String aftForwardFrame;
    @Column(name = "FRAME_NUMBER", length = 20)
    private String frameNumber;
    @Column(name = "LONGITUDINAL", length = 20)
    private String longitudinal;
    @Column(name = "LONGITUDINAL_DIMENSION", length = 30)
    private String longitudinalDimension;
    @Column(name = "PORT_CENTER_STARBOARD_FRAME", length = 1)
    private String portCentStarbFrame;
    @Column(name = "DECK_DIMENSION", length = 30)
    private String deckDimension;
    @Column(name = "ABOVE_BELOW_DECK_LEVEL", length = 1)
    private String aboveBelowDeckLevel;
    @Column(name = "DECK_LEVEL", length = 20)
    private String deckLevel;
    @Column(name = "COMPARTMENT1", length = 40)
    private String compartment1;
    @Column(name = "COMPARTMENT2", length = 40)
    private String compartment2;
    @Column(name = "COMPARTMENT3", length = 40)
    private String compartment3;
    @Column(name = "COMPARTMENT4", length = 40)
    private String compartment4;
    @Column(name = "COMPARTMENT5", length = 40)
    private String compartment5;
    @Column(name = "COMPARTMENT6", length = 40)
    private String compartment6;
    @Column(name = "LOCATION_COMMENT_MTSN")
    private Long locationCommentMtsn;
    @Column(name = "MODULE", length = 3)
    private String module;
    @Column(name = "WHO_MODIFIED", length = 8)
    private String whoModified;
    @JsonSerialize(using= UTCDateSerializer.class)
    @JsonDeserialize(using= UTCDateDeserializer.class)
    @Column(name = "DATE_MODIFIED", length = 7)
    private Date dateModified;

    //non-DB field
    @Transient
    private String commentsText;
    @Transient
    private String isCommentsRevised;
    @Transient
    private String aboveBelowDeckLevelValForReport;
    @Transient
    private String portCentStarbFrameValForReport;
    @Transient
    private String aftForwardFrameValForReport;
    @Transient
    private String dateModifiedForReport;

    // non-DB field for report only
    @JsonIgnore
    @Transient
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