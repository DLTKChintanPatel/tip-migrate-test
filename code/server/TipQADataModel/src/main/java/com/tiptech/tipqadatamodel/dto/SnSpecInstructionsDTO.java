// LINT_TAG 86C5E67C431451CC4429F119E2F5F7FD96439D720E136A76611530FB3A14C569
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.awt.*;
import java.awt.image.BufferedImage;
import java.util.Date;
import java.util.List;

public class SnSpecInstructionsDTO {

    private long specInstSn;
    private long specInstRev;
    private Long specInstOrder;
    private Long specInstMtsn;
    @JsonSerialize(using = JsonDateDetailedSerializer.class)
    @JsonDeserialize(using = JsonDateDetailedDeserializer.class)
    private Date dateModified;
    private String whoModified;
    private Image instImage;
    private String instText;
    private boolean editedSn = false;
    private String RStatus;
    private String segmentList;
    private Long changeEventNum;
    private List<BufferedImage> visibleAttachments;
    private List<MemoTextForReportDTO> instructionCommentsDTO;
    private List<SpecificInstructionEditorDTO> specInstructionEditorDTO;

    public SnSpecInstructionsDTO() {
    }

    public long getSpecInstSn() {
        return specInstSn;
    }

    public void setSpecInstSn(long specInstSn) {
        this.specInstSn = specInstSn;
    }

    public long getSpecInstRev() {
        return specInstRev;
    }

    public void setSpecInstRev(long specInstRev) {
        this.specInstRev = specInstRev;
    }

    public Long getSpecInstOrder() {
        return specInstOrder;
    }

    public void setSpecInstOrder(Long specInstOrder) {
        this.specInstOrder = specInstOrder;
    }

    public Long getSpecInstMtsn() {
        return specInstMtsn;
    }

    public void setSpecInstMtsn(Long specInstMtsn) {
        this.specInstMtsn = specInstMtsn;
    }

    public Date getDateModified() {
        return dateModified;
    }

    public void setDateModified(Date dateModified) {
        this.dateModified = dateModified;
    }

    public String getWhoModified() {
        return whoModified;
    }

    public void setWhoModified(String whoModified) {
        this.whoModified = whoModified;
    }

    public Image getInstImage() {
        return instImage;
    }

    public void setInstImage(Image instImage) {
        this.instImage = instImage;
    }

    public String getInstText() {
        return instText;
    }

    public void setInstText(String instText) {
        this.instText = instText;
    }

    public boolean isEditedSn() {
        return editedSn;
    }

    public void setEditedSn(boolean editedSn) {
        this.editedSn = editedSn;
    }

    public String getRStatus() {
        return RStatus;
    }

    public void setRStatus(String RStatus) {
        this.RStatus = RStatus;
    }

    public String getSegmentList() {
        return segmentList;
    }

    public void setSegmentList(String segmentList) {
        this.segmentList = segmentList;
    }

    public Long getChangeEventNum() {
        return changeEventNum;
    }

    public void setChangeEventNum(Long changeEventNum) {
        this.changeEventNum = changeEventNum;
    }

    public List<MemoTextForReportDTO> getInstructionCommentsDTO() {
        return instructionCommentsDTO;
    }

    public void setInstructionCommentsDTO(List<MemoTextForReportDTO> instructionCommentsDTO) {
        this.instructionCommentsDTO = instructionCommentsDTO;
    }

    public List<SpecificInstructionEditorDTO> getSpecInstructionEditorDTO() {
        return specInstructionEditorDTO;
    }

    public void setSpecInstructionEditorDTO(List<SpecificInstructionEditorDTO> specInstructionEditorDTO) {
        this.specInstructionEditorDTO = specInstructionEditorDTO;
    }

    public List<BufferedImage> getVisibleAttachments() { return visibleAttachments; }

    public void setVisibleAttachments(List<BufferedImage> visibleAttachments) { this.visibleAttachments = visibleAttachments; }

    @Override
    public String toString() {
        return "SnSpecInstructionsDTO{" +
                "specInstSn=" + specInstSn +
                ", specInstRev=" + specInstRev +
                ", specInstOrder=" + specInstOrder +
                ", specInstMtsn=" + specInstMtsn +
                ", dateModified=" + dateModified +
                ", whoModified='" + whoModified + '\'' +
                ", instImage=" + instImage +
                ", instText='" + instText + '\'' +
                ", editedSn=" + editedSn +
                ", RStatus='" + RStatus + '\'' +
                ", segmentList='" + segmentList + '\'' +
                ", changeEventNum=" + changeEventNum +
                ", visibleAttachments=" + visibleAttachments +
                ", instructionCommentsDTO=" + instructionCommentsDTO +
                ", specInstructionEditorDTO=" + specInstructionEditorDTO +
                '}';
    }
}
