// LINT_TAG 791655A510FD3E86B376851FAD6ED064BE579A1E41E3AA6FD41B82C7BA6BB6
package com.tiptech.tipqadatamodel.dto;

import com.fasterxml.jackson.databind.annotation.JsonDeserialize;
import com.fasterxml.jackson.databind.annotation.JsonSerialize;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedDeserializer;
import com.tiptech.tipqadatamodel.util.JsonDateDetailedSerializer;

import java.awt.Image;
import java.util.Date;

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
}
