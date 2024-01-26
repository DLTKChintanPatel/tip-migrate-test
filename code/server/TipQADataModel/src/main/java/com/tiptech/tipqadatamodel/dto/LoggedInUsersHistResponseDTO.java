package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LoggedInUsersHistResponseDTO extends BaseDTO {
    private List<LoggedInUserHistObjDTO> tipqaLoginHistData;
    private List<LoggedInUserHistObjDTO> tipSfeLoginHistData;
    private List<LoggedInUserHistObjDTO> readOnlyLoginHistData;

    public List<LoggedInUserHistObjDTO> getTipqaLoginHistData() {
        return tipqaLoginHistData;
    }

    public void setTipqaLoginHistData(List<LoggedInUserHistObjDTO> tipqaLoginHistData) {
        this.tipqaLoginHistData = tipqaLoginHistData;
    }

    public List<LoggedInUserHistObjDTO> getTipSfeLoginHistData() {
        return tipSfeLoginHistData;
    }

    public void setTipSfeLoginHistData(List<LoggedInUserHistObjDTO> tipSfeLoginHistData) {
        this.tipSfeLoginHistData = tipSfeLoginHistData;
    }

    public List<LoggedInUserHistObjDTO> getReadOnlyLoginHistData() {
        return readOnlyLoginHistData;
    }

    public void setReadOnlyLoginHistData(List<LoggedInUserHistObjDTO> readOnlyLoginHistData) {
        this.readOnlyLoginHistData = readOnlyLoginHistData;
    }
}
