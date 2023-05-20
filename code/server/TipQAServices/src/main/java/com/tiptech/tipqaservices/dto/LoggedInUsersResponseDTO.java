// LINT_TAG 417F13EA19B3DFE4EC42B11872754322B4D59954CBD77FB2535A9D016A6F3CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class LoggedInUsersResponseDTO extends BaseDTO {
    List<LoggedInUsersList> loggedInUsersList;
    private LoggedInUsersCountDTO tipQaCnt;
    private LoggedInUsersCountDTO tipSfeCnt;
    private LoggedInUsersCountDTO readOnlyCnt;

    public LoggedInUsersResponseDTO() {
    }

    public LoggedInUsersResponseDTO(List<LoggedInUsersList> loggedInUsersList) {
        this.loggedInUsersList = loggedInUsersList;
    }

    public List<LoggedInUsersList> getLoggedInUsersList() {
        return loggedInUsersList;
    }

    public void setLoggedInUsersList(List<LoggedInUsersList> loggedInUsersList) {
        this.loggedInUsersList = loggedInUsersList;
    }

    public LoggedInUsersCountDTO getTipQaCnt() {
        return tipQaCnt;
    }

    public void setTipQaCnt(LoggedInUsersCountDTO tipQaCnt) {
        this.tipQaCnt = tipQaCnt;
    }

    public LoggedInUsersCountDTO getTipSfeCnt() {
        return tipSfeCnt;
    }

    public void setTipSfeCnt(LoggedInUsersCountDTO tipSfeCnt) {
        this.tipSfeCnt = tipSfeCnt;
    }

    public LoggedInUsersCountDTO getReadOnlyCnt() {
        return readOnlyCnt;
    }

    public void setReadOnlyCnt(LoggedInUsersCountDTO readOnlyCnt) {
        this.readOnlyCnt = readOnlyCnt;
    }
}
