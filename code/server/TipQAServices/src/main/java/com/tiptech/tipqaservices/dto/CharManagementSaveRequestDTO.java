// LINT_TAG 1E0A39CA0DEA565FE9EC4C61268CAA81D92FBBAFA9E66D98D6C6C98C08265563
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CharManagementSaveRequestDTO extends BaseRequestDTO {
    private GCharManagement charManagement;
    private List<GCharMngmntBubbles> bubbles;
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

    public List<GCharMngmntBubbles> getBubbles() {
        return bubbles;
    }

    public void setBubbles(List<GCharMngmntBubbles> bubbles) {
        this.bubbles = bubbles;
    }

    public String getModuleType() {
        return moduleType;
    }

    public void setModuleType(String moduleType) {
        this.moduleType = moduleType;
    }
}
