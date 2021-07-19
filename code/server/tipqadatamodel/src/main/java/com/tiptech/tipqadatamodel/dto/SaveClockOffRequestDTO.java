package com.tiptech.tipqadatamodel.dto;

import com.tiptech.tipqadatamodel.domain.SfeClock;

import java.util.List;

public class SaveClockOffRequestDTO extends BaseRequestDTO{
    List<SfeClock> sfeClockList;

    public List<SfeClock> getSfeClockList() {
        return sfeClockList;
    }

    public void setSfeClockList(List<SfeClock> sfeClockList) {
        this.sfeClockList = sfeClockList;
    }
}
