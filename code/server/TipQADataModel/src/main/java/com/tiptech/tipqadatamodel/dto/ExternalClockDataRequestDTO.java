// LINT_TAG A8282EF1682F57BACA8C17EADC1F5D379A95F08259E254AE1EEAB2E00B7F6045
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ExternalClockData;

import java.util.List;

public class ExternalClockDataRequestDTO extends BaseRequestDTO {
    private List<ExternalClockData> externalClockInDataList;
    private List<ExternalClockData> externalClockOutDataList;
    private String loginAuthenticated;

    public List<ExternalClockData> getExternalClockInDataList() {
        return externalClockInDataList;
    }

    public void setExternalClockInDataList(List<ExternalClockData> externalClockInDataList) {
        this.externalClockInDataList = externalClockInDataList;
    }

    public List<ExternalClockData> getExternalClockOutDataList() {
        return externalClockOutDataList;
    }

    public void setExternalClockOutDataList(List<ExternalClockData> externalClockOutDataList) {
        this.externalClockOutDataList = externalClockOutDataList;
    }

    public String getLoginAuthenticated() {
        return loginAuthenticated;
    }

    public void setLoginAuthenticated(String loginAuthenticated) {
        this.loginAuthenticated = loginAuthenticated;
    }
}
