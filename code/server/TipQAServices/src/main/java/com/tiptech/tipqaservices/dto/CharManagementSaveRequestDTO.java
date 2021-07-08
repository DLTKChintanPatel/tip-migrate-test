// LINT_TAG FAF6B41EC81BBD7F459C7456E07E3DDD4A6C0106FA3022CD850EDB91725F4D5F
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CharManagementSaveRequestDTO extends BaseRequestDTO {
    GCharManagement charManagement;
    List<GCharMngmntBubbles> bubbles;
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

    public List<GCharMngmntBubbles> getBubbles() {
        return bubbles;
    }

    public void setBubbles(List<GCharMngmntBubbles> bubbles) {
        this.bubbles = bubbles;
    }
}
