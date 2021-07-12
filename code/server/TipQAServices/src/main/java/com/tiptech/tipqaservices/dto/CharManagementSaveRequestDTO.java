// LINT_TAG BAE17A684CA3A21E58A62B3D8768C0183AD5F864D78FAF1DFD6B53B80A8C0260
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;

import java.util.List;

public class CharManagementSaveRequestDTO extends BaseRequestDTO {
    GCharManagement charManagement;
    List<GCharMngmntBubbleResultDTO> bubbles;
    Boolean newRecord;

    public GCharManagement getCharManagement() {
        return charManagement;
    }

    public void setCharManagement(GCharManagement charManagement) {
        this.charManagement = charManagement;
    }

    public Boolean getNewRecord() {
        return newRecord;
    }

    public void setNewRecord(Boolean newRecord) {
        this.newRecord = newRecord;
    }

    public List<GCharMngmntBubbleResultDTO> getBubbles() {
        return bubbles;
    }

    public void setBubbles(List<GCharMngmntBubbleResultDTO> bubbles) {
        this.bubbles = bubbles;
    }
}
