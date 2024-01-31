// LINT_TAG 417F13EA19B3DFE4EC42B11872754322B4D59954CBD77FB2535A9D016A6F3CB
package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.domain.LoggedInUsersList;
import com.tiptech.tipqadatamodel.dto.BaseDTO;
import java.util.List;

public class LoggedInUsersResponseDTO extends BaseDTO {
    List<LoggedInUsersList> loggedInUsersList;
    private Long currentAvg;
    private Long currentPeak;
    private Long weekAvg;
    private Long weekPeak;
    private Long monthAvg;
    private Long monthPeak;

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

    public Long getCurrentAvg() {
        return currentAvg;
    }

    public void setCurrentAvg(Long currentAvg) {
        this.currentAvg = currentAvg;
    }

    public Long getCurrentPeak() {
        return currentPeak;
    }

    public void setCurrentPeak(Long currentPeak) {
        this.currentPeak = currentPeak;
    }

    public Long getWeekAvg() {
        return weekAvg;
    }

    public void setWeekAvg(Long weekAvg) {
        this.weekAvg = weekAvg;
    }

    public Long getWeekPeak() {
        return weekPeak;
    }

    public void setWeekPeak(Long weekPeak) {
        this.weekPeak = weekPeak;
    }

    public Long getMonthAvg() {
        return monthAvg;
    }

    public void setMonthAvg(Long monthAvg) {
        this.monthAvg = monthAvg;
    }

    public Long getMonthPeak() {
        return monthPeak;
    }

    public void setMonthPeak(Long monthPeak) {
        this.monthPeak = monthPeak;
    }
}
