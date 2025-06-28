package com.tiptech.tipqaservices.dto;

import com.tiptech.tipqadatamodel.dto.BaseDTO;
import com.tiptech.tipqadatamodel.dto.SfeClockApiDTO;

import java.util.List;

public class SFEClockAPIResponseDTO extends BaseDTO {

    private List<SfeClockApiDTO> sfeClockList;

    public List<SfeClockApiDTO> getSfeClockList() {
        return sfeClockList;
    }

    public void setSfeClockList(List<SfeClockApiDTO> sfeClockList) {
        this.sfeClockList = sfeClockList;
    }
}
