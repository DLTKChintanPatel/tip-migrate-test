// LINT_TAG 3217337A0258716A874ECF38A273CEA08CC22A8EC73D030E733E884819B739E7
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
}
