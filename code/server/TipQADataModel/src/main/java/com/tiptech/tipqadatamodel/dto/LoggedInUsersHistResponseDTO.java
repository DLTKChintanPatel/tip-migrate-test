package com.tiptech.tipqadatamodel.dto;

import java.util.List;

public class LoggedInUsersHistResponseDTO extends BaseDTO {
    private List<LoggedInUserHistObjDTO> loginHistData;

    public List<LoggedInUserHistObjDTO> getLoginHistData() {
        return loginHistData;
    }

    public void setLoginHistData(List<LoggedInUserHistObjDTO> loginHistData) {
        this.loginHistData = loginHistData;
    }
}
