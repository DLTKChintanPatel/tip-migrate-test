// LINT_TAG 6962D59443A84A58CAC360360F809386AFEF0C6587644FFB8496240D561850D
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.domain.GCharMngmntBubbles;
import com.tiptech.tipqadatamodel.domain.GCharMngmntPartNumRel;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

import java.util.List;

public class CharManagementSaveRequestDTO extends BaseRequestDTO {
    private GCharManagement charManagement;
    private List<GCharMngmntBubbles> bubbles;
    private Boolean newRecord;
    private String moduleType;
    private List<GCharMngmntPartNumRel> partNumberRelList;
    private boolean savePartNumberRelList;
    private boolean completedDrawingDeleteOrReactivate;

    private boolean isDeleting;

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

    public List<GCharMngmntPartNumRel> getPartNumberRelList() {
        return partNumberRelList;
    }

    public void setPartNumberRelList(List<GCharMngmntPartNumRel> partNumberRelList) {
        this.partNumberRelList = partNumberRelList;
    }

    public boolean isSavePartNumberRelList() {
        return savePartNumberRelList;
    }

    public void setSavePartNumberRelList(boolean savePartNumberRelList) {
        this.savePartNumberRelList = savePartNumberRelList;
    }
    public boolean isCompletedDrawingDeleteOrReactivate() {
        return completedDrawingDeleteOrReactivate;
    }

    public void setCompletedDrawingDeleteOrReactivate(boolean completedDrawingDeleteOrReactivate) {
        this.completedDrawingDeleteOrReactivate = completedDrawingDeleteOrReactivate;
    }

    public boolean isDeleting() {
        return isDeleting;
    }

    public void setDeleting(boolean deleting) {
        isDeleting = deleting;
    }
}
