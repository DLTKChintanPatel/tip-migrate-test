// LINT_TAG 9DD5FD9C0B8F506B1A990A72C1A692F56792419B354D2D27A3316DD478E1CE26
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ExternalClockData;

import java.util.List;

public class ExternalClockDataRequestDTO extends BaseRequestDTO {
    private List<ExternalClockData> externalClockInDataList;
    private List<ExternalClockData> externalClockOutDataList;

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
}
