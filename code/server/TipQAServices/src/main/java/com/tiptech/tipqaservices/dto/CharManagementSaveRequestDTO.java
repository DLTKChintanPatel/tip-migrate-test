// LINT_TAG 34806A851B89FB63BBB5AA2BBE9481F05E9216B77186AB1429E0FE23824D6609
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;
import com.tiptech.tipqadatamodel.dto.GCharMngmntBubbleResultDTO;

import java.util.List;

public class CharManagementSaveRequestDTO extends BaseRequestDTO {
    private GCharManagement charManagement;
    private List<GCharMngmntBubbleResultDTO> bubbles;
    private Boolean newRecord;
    private String moduleType;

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

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
}
