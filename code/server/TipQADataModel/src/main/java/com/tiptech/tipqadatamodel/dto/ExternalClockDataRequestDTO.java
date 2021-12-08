// LINT_TAG 9DD5FD9C0B8F506B1A990A72C1A692F56792419B354D2D27A3316DD478E1CE26
package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.ExternalClockData;

import java.util.List;

public class ExternalClockDataRequestDTO extends BaseRequestDTO {
    private boolean isClockIn;
    private ExternalClockData externalClockData;
    private List<ExternalClockData> externalClockDataList;

    public boolean getIsClockIn() {
        return isClockIn;
    }

    public void setIsClockIn(boolean clockIn) {
        isClockIn = clockIn;
    }

    public ExternalClockData getExternalClockData() {
        return externalClockData;
    }

    public void setExternalClockData(ExternalClockData externalClockData) {
        this.externalClockData = externalClockData;
    }

    public List<ExternalClockData> getExternalClockDataList() {
        return externalClockDataList;
    }

    public void setExternalClockDataList(List<ExternalClockData> externalClockDataList) {
        this.externalClockDataList = externalClockDataList;
    }
}
