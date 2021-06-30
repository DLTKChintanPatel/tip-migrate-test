// LINT_TAG 1347BF4FEEA7F3E892D543BA16BA479A0B4C2FE60C9A4114DB3C3E6716EEBEDE
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.GCharManagement;
import com.tiptech.tipqadatamodel.dto.BaseRequestDTO;

public class CharManagementSaveRequestDTO extends BaseRequestDTO {
    GCharManagement charManagement;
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
}
